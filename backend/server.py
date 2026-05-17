from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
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

# Create the main app without a prefix
app = FastAPI(title="PulseFlow AI API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class WaitlistCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    business_type: str = Field(..., min_length=1)
    monthly_leads: str = Field(..., min_length=1)
    notes: Optional[str] = Field(default=None, max_length=1000)


class WaitlistEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    business_type: str
    monthly_leads: str
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Email helper ----------
def _build_admin_email_html(entry: WaitlistEntry) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, Helvetica, sans-serif; background:#f5f5f7; padding:24px;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border:1px solid #e5e7eb;">
          <tr><td style="padding:32px 32px 8px 32px;">
            <div style="font-size:11px; letter-spacing:0.25em; color:#0055FF; font-weight:700;">PULSEFLOW AI</div>
            <h1 style="font-size:28px; margin:8px 0 0 0; color:#0A0A0A;">New Waitlist Signup</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 24px 32px;">
            <table width="100%" cellpadding="8" cellspacing="0" style="font-size:14px; color:#0A0A0A; border-collapse:collapse;">
              <tr><td style="border-bottom:1px solid #e5e7eb; width:160px; color:#4B4B4B;">Name</td><td style="border-bottom:1px solid #e5e7eb;">{entry.name}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Email</td><td style="border-bottom:1px solid #e5e7eb;">{entry.email}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Business Type</td><td style="border-bottom:1px solid #e5e7eb;">{entry.business_type}</td></tr>
              <tr><td style="border-bottom:1px solid #e5e7eb; color:#4B4B4B;">Monthly Leads</td><td style="border-bottom:1px solid #e5e7eb;">{entry.monthly_leads}</td></tr>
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
        "subject": f"New PulseFlow AI waitlist signup — {entry.name}",
        "html": _build_admin_email_html(entry),
    }
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        return result.get("id") if isinstance(result, dict) else None
    except Exception as e:
        logger.error(f"Resend email failed: {e}")
        return None


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "PulseFlow AI API", "status": "ok"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check.get('timestamp'), str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/waitlist", response_model=WaitlistEntry, status_code=201)
async def join_waitlist(payload: WaitlistCreate):
    # Block obvious duplicates (case-insensitive email)
    existing = await db.waitlist.find_one(
        {"email": payload.email.lower()}, {"_id": 0, "email": 1}
    )
    if existing:
        raise HTTPException(status_code=409, detail="This email is already on the waitlist.")

    entry = WaitlistEntry(
        name=payload.name.strip(),
        email=payload.email.lower(),
        business_type=payload.business_type,
        monthly_leads=payload.monthly_leads,
        notes=(payload.notes or None),
    )

    doc = entry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.waitlist.insert_one(doc)

    # Fire-and-forget email (don't fail the signup if email fails)
    asyncio.create_task(_send_admin_notification(entry))

    return entry


@api_router.get("/waitlist/count")
async def waitlist_count():
    count = await db.waitlist.count_documents({})
    return {"count": count}


# Include the router in the main app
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
