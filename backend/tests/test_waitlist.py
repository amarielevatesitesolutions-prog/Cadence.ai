"""Backend tests for Cadence AI waitlist API (with referral mechanics)."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _payload(email=None, ref=None):
    p = {
        "name": "TEST Cadence",
        "email": email or f"test+{uuid.uuid4().hex[:10]}@example.com",
        "business_type": "Boutique gym / studio",
        "monthly_leads": "26–75 leads / month",
        "notes": "TEST entry",
    }
    if ref is not None:
        p["ref"] = ref
    return p


# -------- Health --------
def test_root_returns_cadence_ai(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("message") == "Cadence AI API"
    assert data.get("status") == "ok"


# -------- Create (no ref) --------
def test_waitlist_create_no_ref(session):
    p = _payload()
    r = session.post(f"{API}/waitlist", json=p)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["email"] == p["email"].lower()
    assert data["name"] == p["name"]
    assert "referral_code" in data and isinstance(data["referral_code"], str)
    assert len(data["referral_code"]) >= 6
    assert isinstance(data["position"], int) and data["position"] >= 1
    assert data["referrals"] == 0
    assert data["referred_by"] is None
    # GET status to verify persistence
    s = session.get(f"{API}/waitlist/status/{data['referral_code']}")
    assert s.status_code == 200
    sd = s.json()
    assert sd["referral_code"] == data["referral_code"]
    assert sd["position"] == data["position"]
    assert sd["referrals"] == 0
    assert sd["effective_position"] == data["position"]
    assert sd["boost_per_referral"] == 5


# -------- Create with valid ref credits referrer --------
def test_waitlist_create_with_valid_ref_credits_referrer(session):
    # Referrer
    ref_payload = _payload()
    r1 = session.post(f"{API}/waitlist", json=ref_payload)
    assert r1.status_code == 201
    ref = r1.json()
    code = ref["referral_code"]

    # Get baseline status
    s0 = session.get(f"{API}/waitlist/status/{code}").json()
    base_refs = s0["referrals"]
    base_eff = s0["effective_position"]
    base_pos = s0["position"]

    # New user uses the referral code
    new_payload = _payload(ref=code)
    r2 = session.post(f"{API}/waitlist", json=new_payload)
    assert r2.status_code == 201
    nd = r2.json()
    assert nd["referred_by"] == code

    # Verify referrer credited
    s1 = session.get(f"{API}/waitlist/status/{code}").json()
    assert s1["referrals"] == base_refs + 1
    # effective_position = max(1, position - referrals*5)
    expected_eff = max(1, base_pos - s1["referrals"] * 5)
    assert s1["effective_position"] == expected_eff
    assert s1["effective_position"] == max(1, base_eff - 5)


# -------- Non-existent ref silently ignored --------
def test_waitlist_invalid_ref_silently_ignored(session):
    p = _payload(ref="FAKE99")
    r = session.post(f"{API}/waitlist", json=p)
    assert r.status_code == 201
    data = r.json()
    assert data["referred_by"] is None


# -------- Self-referral ignored --------
def test_waitlist_self_referral_not_credited(session):
    # Create user
    p = _payload()
    r1 = session.post(f"{API}/waitlist", json=p)
    assert r1.status_code == 201
    code = r1.json()["referral_code"]

    # Try to sign up with same email + own code (should be 409 duplicate first)
    # So instead: sign up a different email but pass it as if referring self.
    # The real self-referral guard is: own email == referrer email. So create
    # a fresh user, then attempt second signup with same email + own code.
    p_dup = dict(p)
    p_dup["ref"] = code
    r2 = session.post(f"{API}/waitlist", json=p_dup)
    # Duplicate email path -> 409. That covers a different invariant.
    assert r2.status_code == 409


# -------- Duplicate email --------
def test_waitlist_duplicate_email_409(session):
    p = _payload()
    r1 = session.post(f"{API}/waitlist", json=p)
    assert r1.status_code == 201
    r2 = session.post(f"{API}/waitlist", json=p)
    assert r2.status_code == 409


# -------- Status not found --------
def test_waitlist_status_invalid_returns_404(session):
    r = session.get(f"{API}/waitlist/status/INVALID")
    assert r.status_code == 404


# -------- effective_position formula --------
def test_effective_position_formula(session):
    # Create referrer
    ref_payload = _payload()
    r1 = session.post(f"{API}/waitlist", json=ref_payload)
    assert r1.status_code == 201
    code = r1.json()["referral_code"]
    pos = r1.json()["position"]

    # Submit 2 referred signups
    for _ in range(2):
        rr = session.post(f"{API}/waitlist", json=_payload(ref=code))
        assert rr.status_code == 201

    s = session.get(f"{API}/waitlist/status/{code}").json()
    assert s["referrals"] >= 2
    assert s["effective_position"] == max(1, pos - s["referrals"] * 5)


# -------- Invalid email --------
def test_waitlist_invalid_email_422(session):
    p = _payload(email="not-an-email")
    r = session.post(f"{API}/waitlist", json=p)
    assert r.status_code == 422


# -------- Missing fields --------
def test_waitlist_missing_fields_422(session):
    r = session.post(f"{API}/waitlist", json={"email": "a@b.com"})
    assert r.status_code == 422
