import pytest
import requests
import subprocess
import time
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_backend_health():
    """Test backend health endpoint"""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_ollama_connection():
    """Test Ollama availability"""
    try:
        response = requests.get("http://localhost:11434/api/tags", timeout=5)
        assert response.status_code == 200
    except requests.exceptions.ConnectionError:
        pytest.skip("Ollama not running")

def test_automation_actions():
    """Test automation endpoints"""
    response = client.post("/api/automation/execute", json={
        "action": "open_app",
        "params": {"app_name": "calculator"}
    })
    # This might fail if pyautogui isn't configured or calculator isn't available, 
    # but the API should return a valid response.
    assert response.status_code in [200, 400]
