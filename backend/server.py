from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import secrets
import resend
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend setup
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'onboarding@resend.dev')

REFERRAL_BOOST = 5  # spots skipped per successful referral

app = FastAPI(title="Cadence AI API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class WaitlistCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    business_type: str = Field(..., min_length=1)
    monthly_leads: str = Field(..., min_length=1)
    notes: Optional[str] = Field(default=None, max_length=1000)
    ref: Optional[str] = Field(default=None, max_length=16)  # referral code


class WaitlistEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    referral_code: str
    name: str
    email: EmailStr
    business_type: str
    monthly_leads: str
    notes: Optional[str] = None
    position: int
    referrals: int = 0
    referred_by: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class WaitlistStatus(BaseModel):
    referral_code: str
    name: str
    position: int
    referrals: int
    effective_position: int
    boost_per_referral: int


# ---------- Helpers ----------
def _generate_referral_code() -> str:
    # 6-char URL-safe code, ~57 bits of entropy — plenty for a waitlist
    return secrets.token_urlsafe(5)[:6].upper()


async def _unique_referral_code() -> str:
    for _ in range(8):
        code = _generate_referral_code()
        exists = await db.waitlist.find_one({"referral_code": code}, {"_id": 0, "referral_code": 1})
        if not exists:
            return code
    # extremely unlikely fallback
    return _generate_referral_code() + secrets.token_urlsafe(2)[:2].upper()


def _build_admin_email_html(entry: WaitlistEntry) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, Helvetica, sans-serif; background:#f5f5f7; padding:24px;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border:1px solid #e5e7eb;">
          <tr><td style="padding:32px 32px 8px 32px;">
            <div style="font-size:11px; letter-spacing:0.25em; color:#0055FF; font-weight:700;">CADENCE AI</div>
            <h1 style="font-size:28px; margin:8px 0 0 0; color:#0A0A0A;">New Waitlist Signup · #{entry.position}</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 24px 32px;">
            <table width="100%" cellpadding="8" cellspacing="0" style="font-size:14px; color:#0A0A0A; border-collapse:collapse;">
              <tr><td style="border-bottom:1px solid #e5e7eb; width:160px; color:#4B4B4B;">Name</td><td style="border-bottom:1px solid #e5e7eb;">{entry.name}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Email</td><td style="border-bottom:1px solid #e5e7eb;">{entry.email}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Business Type</td><td style="border-bottom:1px solid #e5e7eb;">{entry.business_type}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Monthly Leads</td><td style="border-bottom:1px solid #e5e7eb;">{entry.monthly_leads}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Referred By</td><td style="border-bottom:1px solid #e5e7eb;">{entry.referred_by or '—'}</td></tr>
              <tr><td style="color:#4B4B4B; vertical-align:top;">Notes</td><td>{(entry.notes or '—')}</td></tr>
            </table>
          </td></tr>
          <tr><td style="padding:16px 32px 32px 32px; font-size:12px; color:#4B4B4B;">
            Submitted at {entry.created_at.isoformat()}
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


async def _send_admin_notification(entry: WaitlistEntry) -> Optional[str]:
    if not resend.api_key:
        logger.warning("RESEND_API_KEY not configured; skipping email notification")
        return None
    params = {
        "from": SENDER_EMAIL,
        "to": [ADMIN_EMAIL],
        "subject": f"New Cadence AI waitlist signup — {entry.name} (#{entry.position})",
        "html": _build_admin_email_html(entry),
    }
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        return result.get("id") if isinstance(result, dict) else None
    except Exception as e:
        logger.error(f"Resend email failed: {e}")
        return None


def _effective_position(position: int, referrals: int) -> int:
    return max(1, position - referrals * REFERRAL_BOOST)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Cadence AI API", "status": "ok"}


@api_router.post("/waitlist", response_model=WaitlistEntry, status_code=201)
async def join_waitlist(payload: WaitlistCreate):
    email_lower = payload.email.lower()

    existing = await db.waitlist.find_one(
        {"email": email_lower}, {"_id": 0, "email": 1}
    )
    if existing:
        raise HTTPException(status_code=409, detail="This email is already on the waitlist.")

    # Resolve referrer (if any) — must exist and not be self
    referred_by_code: Optional[str] = None
    if payload.ref:
        ref_code = payload.ref.strip().upper()
        referrer = await db.waitlist.find_one(
            {"referral_code": ref_code}, {"_id": 0, "referral_code": 1, "email": 1}
        )
        if referrer and referrer.get("email") != email_lower:
            referred_by_code = ref_code

    # Position = current count + 1 (waitlist scale; race conditions tolerable)
    position = (await db.waitlist.count_documents({})) + 1
    code = await _unique_referral_code()

    entry = WaitlistEntry(
        referral_code=code,
        name=payload.name.strip(),
        email=email_lower,
        business_type=payload.business_type,
        monthly_leads=payload.monthly_leads,
        notes=(payload.notes or None),
        position=position,
        referred_by=referred_by_code,
    )

    doc = entry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.waitlist.insert_one(doc)

    # Credit the referrer (atomic)
    if referred_by_code:
        await db.waitlist.update_one(
            {"referral_code": referred_by_code},
            {"$inc": {"referrals": 1}},
        )

    asyncio.create_task(_send_admin_notification(entry))
    return entry


@api_router.get("/waitlist/count")
async def waitlist_count():
    count = await db.waitlist.count_documents({})
    return {"count": count}


@api_router.get("/waitlist/status/{code}", response_model=WaitlistStatus)
async def waitlist_status(code: str):
    code_upper = code.strip().upper()
    entry = await db.waitlist.find_one(
        {"referral_code": code_upper},
        {"_id": 0, "referral_code": 1, "name": 1, "position": 1, "referrals": 1},
    )
    if not entry:
        raise HTTPException(status_code=404, detail="Referral code not found.")

    referrals = int(entry.get("referrals", 0) or 0)
    position = int(entry["position"])
    return WaitlistStatus(
        referral_code=entry["referral_code"],
        name=entry["name"],
        position=position,
        referrals=referrals,
        effective_position=_effective_position(position, referrals),
        boost_per_referral=REFERRAL_BOOST,
    )


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
