import pytest
from fastapi.testclient import TestClient
import sys
import os

# Add services/api to python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "none (stateless)"

def test_capabilities():
    response = client.get("/capabilities")
    assert response.status_code == 200
    data = response.json()
    assert "axe-core 4.10.2" in data["engine"]
    assert "desktop" in data["viewports"]

def test_ssrf_protection_localhost():
    response = client.post("/api/v1/scans/run", json={"url": "http://localhost:8080"})
    assert response.status_code == 400
    assert "SSRF Protection" in response.json()["detail"]

def test_valid_scan_run():
    response = client.post("/api/v1/scans/run", json={"url": "https://example.com", "mode": "quick"})
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "completed"
    assert data["findings_count"] > 0

def test_repair_generation():
    response = client.post(
        "/api/v1/repairs/generate",
        json={
            "rule_id": "button-name",
            "element_snippet": "<button><svg /></button>",
            "css_selector": "button.icon",
            "wcag_criteria": "4.1.2 Name, Role, Value",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "unified_diff" in data
    assert data["status"] == "syntax_checked"
