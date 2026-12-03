"""API tests: run with `.venv/Scripts/python -m pytest tests` (uses the in-memory store)."""

import importlib
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))

GOOD = {"name": "Ada", "email": "ada@example.com", "message": "Hello, I'd like a website for my shop."}
PASSWORD = "a-long-test-inbox-password-123"


@pytest.fixture
def client(monkeypatch):
    for k in ("PORTFOLIO_SUPABASE_URL", "PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY", "VERCEL", "VERCEL_URL"):
        monkeypatch.delenv(k, raising=False)
    monkeypatch.setenv("INBOX_PASSWORD", PASSWORD)
    import index

    importlib.reload(index)  # fresh in-memory store and attempt counters
    return TestClient(index.app)


def post(client, body, **headers):
    return client.post("/api/py/contact", json=body, headers=headers)


def test_health(client):
    r = client.get("/api/py/health")
    assert r.status_code == 200 and r.json()["store"] == "memory"


def test_contact_saves_and_inbox_lists(client):
    assert post(client, GOOD).status_code == 201
    r = client.get("/api/py/inbox", headers={"Authorization": f"Bearer {PASSWORD}"})
    assert r.status_code == 200
    msgs = r.json()["messages"]
    assert len(msgs) == 1 and msgs[0]["email"] == "ada@example.com"


@pytest.mark.parametrize(
    "field,value",
    [("name", ""), ("name", "x" * 101), ("email", "not-an-email"), ("email", "a@b"), ("message", "short"), ("message", "x" * 4001)],
)
def test_validation_returns_friendly_400(client, field, value):
    r = post(client, {**GOOD, field: value})
    assert r.status_code == 400
    assert field in r.json()["errors"]


def test_missing_fields(client):
    r = post(client, {})
    assert r.status_code == 400
    assert set(r.json()["errors"]) >= {"name", "email", "message"}


def test_honeypot_is_silently_dropped(client):
    assert post(client, {**GOOD, "website": "http://spam.example"}).status_code == 201  # looks like success to the bot
    r = client.get("/api/py/inbox", headers={"Authorization": f"Bearer {PASSWORD}"})
    assert r.json()["messages"] == []


def test_rate_limit(client):
    for _ in range(3):
        assert post(client, GOOD).status_code == 201
    assert post(client, GOOD).status_code == 429


def test_foreign_origin_rejected(client):
    assert post(client, GOOD, Origin="https://evil.example").status_code == 403


def test_allowed_origin_accepted(client):
    assert post(client, GOOD, Origin="http://localhost:3000").status_code == 201


def test_body_too_large(client):
    r = client.post("/api/py/contact", content=b'{"x":"' + b"a" * 11000 + b'"}', headers={"Content-Type": "application/json"})
    assert r.status_code == 413


def test_non_json_rejected(client):
    r = client.post("/api/py/contact", content=b"name=a", headers={"Content-Type": "application/x-www-form-urlencoded"})
    assert r.status_code == 415


def test_html_is_stored_as_text_not_rendered(client):
    body = {**GOOD, "message": "<script>alert(1)</script> hello there"}
    assert post(client, body).status_code == 201
    msgs = client.get("/api/py/inbox", headers={"Authorization": f"Bearer {PASSWORD}"}).json()["messages"]
    assert msgs[0]["message"] == body["message"]  # stored verbatim; the inbox UI renders it as text


def test_inbox_requires_password(client):
    assert client.get("/api/py/inbox").status_code == 401
    assert client.get("/api/py/inbox", headers={"Authorization": "Bearer wrong"}).status_code == 401


def test_inbox_locks_after_repeated_failures(client):
    for _ in range(5):
        client.get("/api/py/inbox", headers={"Authorization": "Bearer wrong"})
    r = client.get("/api/py/inbox", headers={"Authorization": f"Bearer {PASSWORD}"})
    assert r.status_code == 429


def test_inbox_fails_closed_without_password(client, monkeypatch):
    monkeypatch.setenv("INBOX_PASSWORD", "short")
    assert client.get("/api/py/inbox", headers={"Authorization": "Bearer short"}).status_code == 503


def test_fails_closed_on_vercel_without_storage(client, monkeypatch):
    monkeypatch.setenv("VERCEL", "1")
    assert post(client, GOOD).status_code == 503


def test_no_cache_and_nosniff_headers(client):
    r = client.get("/api/py/health")
    assert r.headers["cache-control"] == "no-store"
    assert r.headers["x-content-type-options"] == "nosniff"
