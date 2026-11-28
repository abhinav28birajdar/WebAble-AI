import asyncio
from pathlib import Path
import sys
from uuid import uuid4

from playwright.async_api import async_playwright

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import agent
from agent import AXE_SCRIPT, _audit_current_page, _snapshot

FIXTURE = Path(__file__).resolve().parents[1] / "fixtures" / "accessibility-demo.html"


def test_real_chromium_audit_and_observed_disclosure_state():
    async def run():
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(headless=True)
            page = await browser.new_page()
            await page.set_content(FIXTURE.read_text(encoding="utf-8"))
            await page.add_script_tag(path=str(AXE_SCRIPT))

            initial = await _snapshot(page)
            disclosure = next(item for item in initial["controls"] if item["name"] == "Show details")
            assert not any(item["name"] == "Delete project" for item in initial["controls"])

            findings, evaluated = await _audit_current_page(
                {"page": page, "wcag_level": "AA"},
                "state-initial",
            )
            rule_ids = {finding["ruleId"] for finding in findings}
            assert {"button-name", "image-alt", "label"} <= rule_ids
            assert evaluated > len(rule_ids)

            await page.locator(disclosure["selector"]).click()
            assert await page.locator("#details").is_visible()
            await browser.close()

    asyncio.run(run())


def test_langgraph_run_uses_observations_and_reports_real_browser_evidence(monkeypatch):
    async def run():
        fixture_html = """<!doctype html>
        <html lang="en"><head><title>Local e2e fixture</title></head>
        <body><main><h1>Audit fixture</h1>
        <button type="button" aria-expanded="false" aria-controls="hidden" id="toggle">Reveal content</button>
        <div id="hidden" hidden><img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="></div>
        <button type="button"><svg aria-hidden="true"></svg></button>
        <script>document.querySelector('#toggle').addEventListener('click', e => {
          e.currentTarget.setAttribute('aria-expanded', 'true');
          document.querySelector('#hidden').hidden = false;
        });</script></main></body></html>"""

        async def serve(reader, writer):
            await reader.readuntil(b"\r\n\r\n")
            body = fixture_html.encode("utf-8")
            writer.write(
                b"HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\n"
                + f"Content-Length: {len(body)}\r\nConnection: close\r\n\r\n".encode()
                + body
            )
            await writer.drain()
            writer.close()
            await writer.wait_closed()

        server = await asyncio.start_server(serve, "127.0.0.1", 0)
        port = server.sockets[0].getsockname()[1]
        target_url = f"http://webable-fixture.test:{port}/"

        async def allow_fixture(url):
            return url

        async def resolve_fixture(hostname, requested_port):
            assert hostname == "webable-fixture.test"
            return {"127.0.0.1"}

        monkeypatch.setattr(agent, "validate_resolved_url", allow_fixture)
        monkeypatch.setattr(agent, "resolve_public_host", resolve_fixture)
        events = []

        async def emit(event_type, phase, message, payload):
            events.append({"type": event_type, "payload": payload})

        try:
            report = await agent.execute_agent(
                run_id=str(uuid4()),
                target_url=target_url,
                mode="standard",
                viewport="desktop",
                wcag_level="AA",
                max_states=3,
                emit=emit,
            )
        finally:
            server.close()
            await server.wait_closed()

        assert report["status"] == "completed"
        assert report["pages"][0]["title"] == "Local e2e fixture"
        assert report["summary"]["statesExplored"] >= 2
        assert any(item["ruleId"] == "button-name" for item in report["allFindings"])
        assert all(item["confidence"] == "verified_automated_violation" for item in report["allFindings"])
        assert any(item["type"] == "plan_created" for item in events)
        assert any(
            item["type"] == "tool_started" and item["payload"].get("tool") == "click_safe_control"
            for item in events
        )
        assert any(item["type"] == "state_discovered" for item in events)
        assert report["execution"]["toolCalls"] <= report["execution"]["budgets"]["maxToolCalls"]

    asyncio.run(run())
