"""Backend tests for PulseFlow AI waitlist API."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://fitness-ai-hub-22.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _payload(email=None):
    return {
        "name": "TEST Playwright",
        "email": email or f"test+{uuid.uuid4().hex[:10]}@example.com",
        "business_type": "Boutique Gym",
        "monthly_leads": "50-200",
        "notes": "TEST entry",
    }


# Health
def test_root_ok(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"


# Waitlist create
def test_waitlist_create_success_and_count(session):
    before = session.get(f"{API}/waitlist/count").json().get("count", 0)
    p = _payload()
    r = session.post(f"{API}/waitlist", json=p)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["email"] == p["email"].lower()
    assert data["name"] == p["name"]
    assert "id" in data and "created_at" in data
    # count incremented
    after = session.get(f"{API}/waitlist/count").json().get("count", 0)
    assert after >= before + 1


# Duplicate
def test_waitlist_duplicate_returns_409(session):
    p = _payload()
    r1 = session.post(f"{API}/waitlist", json=p)
    assert r1.status_code == 201
    r2 = session.post(f"{API}/waitlist", json=p)
    assert r2.status_code == 409
    assert "already" in r2.json().get("detail", "").lower()


# Duplicate case-insensitive
def test_waitlist_duplicate_case_insensitive(session):
    email = f"TEST+CASE{uuid.uuid4().hex[:8]}@Example.COM"
    p = _payload(email=email)
    r1 = session.post(f"{API}/waitlist", json=p)
    assert r1.status_code == 201
    p2 = _payload(email=email.lower())
    r2 = session.post(f"{API}/waitlist", json=p2)
    assert r2.status_code == 409


# Invalid email
def test_waitlist_invalid_email(session):
    p = _payload(email="not-an-email")
    r = session.post(f"{API}/waitlist", json=p)
    assert r.status_code == 422


# Missing fields
def test_waitlist_missing_fields(session):
    r = session.post(f"{API}/waitlist", json={"email": "a@b.com"})
    assert r.status_code == 422


# Count endpoint
def test_waitlist_count_returns_int(session):
    r = session.get(f"{API}/waitlist/count")
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data.get("count"), int)
    assert data["count"] >= 1
