import asyncio
import json
import logging
import os
import time
from collections import defaultdict, deque
from datetime import datetime, timezone
from typing import Any, Literal
from uuid import uuid4

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from dotenv import load_dotenv

load_dotenv()

from agent import AXE_SCRIPT, execute_agent
from security import UnsafeTargetError, validate_resolved_url, validate_target_url


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        return json.dumps({
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname.lower(),
            "message": record.getMessage(),
            "logger": record.name,
        })


handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"), handlers=[handler], force=True)
logger = logging.getLogger("webable.api")

app = FastAPI(
    title="WebAble AI API",
    version="1.0.0",
    description="Request-scoped Playwright and axe-core accessibility investigations.",
    docs_url="/docs" if os.getenv("APP_ENV") != "production" else None,
    openapi_url="/openapi.json" if os.getenv("APP_ENV") != "production" else None,
)

configured_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=configured_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Request-ID"],
)

MAX_CONCURRENT_RUNS = max(1, int(os.getenv("MAX_CONCURRENT_RUNS", "1")))
MAX_EXECUTION_SECONDS = max(20, int(os.getenv("MAX_EXECUTION_SECONDS", "180")))
rate_limits: dict[str, deque[float]] = defaultdict(deque)
active_runs = 0


class RunRequest(BaseModel):
    url: str = Field(min_length=8, max_length=2048)
    mode: Literal["quick", "standard", "deep", "custom"] = "standard"
    viewport: Literal["desktop", "tablet", "mobile"] = "desktop"
    wcag_level: Literal["A", "AA", "AAA"] = "AA"
    max_states: int = Field(default=4, ge=1, le=6)


class UrlRequest(BaseModel):
    url: str = Field(min_length=8, max_length=2048)


def _event(run_id: str, event_type: str, phase: str, message: str, payload: dict[str, Any]) -> dict[str, Any]:
    return {
        "version": "1.0",
        "run_id": run_id,
        "event_id": str(uuid4()),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "type": event_type,
        "phase": phase,
        "message": message,
        "payload": payload,
    }


def _check_rate_limit(request: Request) -> None:
    client_host = request.client.host if request.client else "unknown"
    now = time.monotonic()
    if len(rate_limits) > 2048:
        stale = [
            key for key, events in rate_limits.items()
            if not events or now - events[-1] > 60
        ]
        for key in stale:
            rate_limits.pop(key, None)
        if len(rate_limits) > 2048 and client_host not in rate_limits:
            raise HTTPException(status_code=429, detail="Run rate limiter capacity is temporarily full.")
    recent = rate_limits[client_host]
    while recent and now - recent[0] > 60:
        recent.popleft()
    if len(recent) >= 10:
        raise HTTPException(status_code=429, detail="Run rate limit exceeded; try again in one minute.")
    recent.append(now)


@app.middleware("http")
async def security_headers(request: Request, call_next: Any) -> Any:
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/health")
@app.get("/healthz")
def health_check() -> dict[str, str]:
    return {
        "status": "healthy",
        "service": "WebAble AI API",
        "database": "none (request-scoped)",
    }


@app.get("/ready")
@app.get("/readyz")
async def readiness_check() -> dict[str, Any]:
    browser_available = False
    try:
        from playwright.async_api import async_playwright

        async with async_playwright() as playwright:
            browser_available = os.path.isfile(playwright.chromium.executable_path)
    except (ImportError, OSError):
        pass
    axe_available = AXE_SCRIPT.is_file()
    if not browser_available or not axe_available:
        raise HTTPException(status_code=503, detail={
            "status": "not_ready",
            "playwright_available": browser_available,
            "axe_core_available": axe_available,
        })
    return {"status": "ready", "playwright_available": True, "axe_core_available": True}


@app.get("/api/v1/capabilities")
def get_capabilities() -> dict[str, Any]:
    return {
        "api_version": "v1",
        "execution": "request-scoped-server-sent-events",
        "database": False,
        "browser": "Playwright Chromium",
        "accessibility_engine": "axe-core 4.14.1",
        "wcag_tags": ["WCAG 2 A", "WCAG 2 AA", "WCAG 2.1 A/AA", "WCAG 2.2 AA"],
        "viewports": ["desktop", "tablet", "mobile"],
        "max_states": 6,
        "source_repairs": False,
        "github_pull_requests": False,
        "model_reasoning": bool(os.getenv("GEMINI_API_KEY") and os.getenv("AGENT_MODEL")),
    }


@app.get("/api/v1/config/public")
def public_config() -> dict[str, Any]:
    return {
        "api_version": "v1",
        "model_configured": bool(os.getenv("GEMINI_API_KEY") and os.getenv("AGENT_MODEL")),
        "github_integration_configured": False,
        "database_enabled": False,
    }


@app.post("/api/v1/validate-url")
async def validate_url(request: UrlRequest) -> dict[str, Any]:
    try:
        url = await validate_resolved_url(request.url)
    except UnsafeTargetError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    return {"valid": True, "url": url}


@app.post("/api/v1/runs/stream")
async def stream_run(run_request: RunRequest, request: Request) -> StreamingResponse:
    global active_runs
    try:
        validated_url = validate_target_url(run_request.url)
    except UnsafeTargetError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    _check_rate_limit(request)
    if active_runs >= MAX_CONCURRENT_RUNS:
        raise HTTPException(status_code=429, detail="The bounded scan capacity is currently in use.")
    active_runs += 1
    run_id = str(uuid4())
    queue: asyncio.Queue[dict[str, Any] | None] = asyncio.Queue()

    async def emit(event_type: str, phase: str, message: str, payload: dict[str, Any] | None = None) -> None:
        await queue.put(_event(run_id, event_type, phase, message, payload or {}))

    async def run() -> None:
        try:
            await emit("run_started", "initialization", "Accessibility investigation started.", {
                "url": validated_url, "viewport": run_request.viewport, "max_states": run_request.max_states,
            })
            async with asyncio.timeout(MAX_EXECUTION_SECONDS):
                report = await execute_agent(
                    run_id=run_id,
                    target_url=validated_url,
                    mode=run_request.mode,
                    viewport=run_request.viewport,
                    wcag_level=run_request.wcag_level,
                    max_states=run_request.max_states,
                    emit=emit,
                )
            await emit("run_completed", "completed", "Accessibility investigation completed.", {"report": report})
            logger.info("run completed: %s", run_id)
        except asyncio.CancelledError:
            await emit("run_cancelled", "cancelled", "Run cancelled because the client disconnected.", {})
            raise
        except TimeoutError:
            await emit("run_failed", "failed", f"Execution exceeded {MAX_EXECUTION_SECONDS} seconds.", {
                "error_code": "execution_timeout",
            })
            logger.warning("run timed out: %s", run_id)
        except Exception as exc:
            await emit("run_failed", "failed", str(exc)[:500], {"error_code": type(exc).__name__})
            logger.exception("run failed: %s", run_id)
        finally:
            await queue.put(None)

    async def event_stream():
        global active_runs
        task = asyncio.create_task(run(), name=f"webable-run-{run_id}")
        last_keepalive = time.monotonic()
        try:
            while True:
                if await request.is_disconnected():
                    task.cancel()
                    break
                try:
                    event = await asyncio.wait_for(queue.get(), timeout=0.5)
                except TimeoutError:
                    if time.monotonic() - last_keepalive >= 15:
                        yield ": keep-alive\n\n"
                        last_keepalive = time.monotonic()
                    continue
                if event is None:
                    break
                yield f"id: {event['event_id']}\nevent: {event['type']}\ndata: {json.dumps(event, separators=(',', ':'))}\n\n"
        finally:
            if not task.done():
                task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
            active_runs -= 1

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
            "X-Content-Type-Options": "nosniff",
        },
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", "8000")))
