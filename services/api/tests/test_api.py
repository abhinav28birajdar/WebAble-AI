import asyncio
import os
import socket
import sys

import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import main
from agent import _map_findings
from security import UnsafeTargetError, resolve_public_host, validate_target_url

client = TestClient(main.app)


def test_health_and_readiness():
    assert client.get("/health").json()["database"] == "none (request-scoped)"
    readiness = client.get("/ready")
    assert readiness.status_code == 200
    assert readiness.json()["axe_core_available"] is True


def test_capabilities_report_real_available_features():
    capabilities = client.get("/api/v1/capabilities").json()
    assert capabilities["browser"] == "Playwright Chromium"
    assert capabilities["accessibility_engine"] == "axe-core 4.14.1"
    assert capabilities["database"] is False
    assert capabilities["source_repairs"] is False


@pytest.mark.parametrize(
    "url",
    [
        "http://localhost",
        "https://127.0.0.1",
        "http://10.1.2.3",
        "http://172.20.1.2",
        "http://192.168.1.1",
        "http://169.254.169.254",
        "http://metadata.google.internal",
        "https://user:password@example.com",
        "https://example.com:8443",
        "file:///C:/Windows/win.ini",
    ],
)
def test_unsafe_targets_are_rejected(url):
    with pytest.raises(UnsafeTargetError):
        validate_target_url(url)


def test_public_http_url_is_accepted():
    assert validate_target_url("https://example.com/path") == "https://example.com/path"


def test_dns_resolution_blocks_private_addresses(monkeypatch):
    class FakeLoop:
        async def getaddrinfo(self, hostname, port, type):
            return [(socket.AF_INET, socket.SOCK_STREAM, 6, "", ("10.0.0.8", port))]

    monkeypatch.setattr(asyncio, "get_running_loop", lambda: FakeLoop())
    with pytest.raises(UnsafeTargetError, match="private"):
        asyncio.run(resolve_public_host("public-looking.example", 443))


def test_axe_findings_are_mapped_to_real_node_evidence():
    findings = _map_findings(
        [{
            "id": "button-name",
            "help": "Buttons must have discernible text",
            "description": "Ensure buttons have accessible names.",
            "impact": "critical",
            "tags": ["wcag412", "wcag2a"],
            "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/button-name",
            "nodes": [{
                "target": ["button.icon-only"],
                "html": '<button class="icon-only"><svg></svg></button>',
                "failureSummary": "Fix any of the following: Element does not have an accessible name",
            }],
        }],
        "https://example.com",
        "state-initial",
    )
    assert len(findings) == 1
    assert findings[0]["ruleId"] == "button-name"
    assert findings[0]["evidence"]["cssSelector"] == "button.icon-only"
    assert findings[0]["impact"] == "critical"
    assert findings[0]["confidence"] == "verified_automated_violation"
    assert findings[0]["wcagCriteria"] == ["4.1.2 Name, Role, Value (A)"]


def test_stream_endpoint_emits_versioned_real_run_events(monkeypatch):
    async def fake_agent(run_id, target_url, mode, viewport, wcag_level, max_states, emit):
        await emit("page_loaded", "initial_observation", "Target loaded.", {"url": target_url})
        return {
            "id": run_id,
            "targetUrl": target_url,
            "allFindings": [],
            "summary": {"totalViolations": 0},
            "pages": [],
        }

    monkeypatch.setattr(main, "execute_agent", fake_agent)
    with client.stream(
        "POST",
        "/api/v1/runs/stream",
        json={"url": "https://example.com", "viewport": "desktop", "max_states": 2},
    ) as response:
        body = "".join(response.iter_text())

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    assert "event: run_started" in body
    assert "event: page_loaded" in body
    assert "event: run_completed" in body
    assert '"version":"1.0"' in body
    assert '"report":{"id":' in body


def test_stream_endpoint_reports_agent_failures_without_success(monkeypatch):
    async def failing_agent(**kwargs):
        raise RuntimeError("Chromium startup failed")

    monkeypatch.setattr(main, "execute_agent", failing_agent)
    response = client.post(
        "/api/v1/runs/stream",
        json={"url": "https://example.com", "viewport": "desktop", "max_states": 1},
    )
    assert "event: run_failed" in response.text
    assert "Chromium startup failed" in response.text
    assert "event: run_completed" not in response.text


def test_stream_endpoint_rejects_local_targets_before_streaming():
    response = client.post(
        "/api/v1/runs/stream",
        json={"url": "http://127.0.0.1", "viewport": "desktop", "max_states": 1},
    )
    assert response.status_code == 400
    assert "local IP" in response.json()["detail"]
