"""Portfolio API (FastAPI), deployed as one Vercel Python function.

Routes (all under /api/py):
  GET  /api/py/health    liveness check
  POST /api/py/contact   save a contact-form message
  GET  /api/py/inbox     list messages (Authorization: Bearer <INBOX_PASSWORD>)

Messages are stored in Supabase (table public.portfolio_messages) through its REST
API with the service-role key, which never leaves the server. Without Supabase
settings (local development and tests) an in-memory store is used, unless the code
runs on Vercel, where missing settings fail closed.

Environment variables: see .env.example and docs/API_DOCUMENTATION.md.
"""

from __future__ import annotations

import hashlib
import hmac
import os
import re
import time
from datetime import datetime, timedelta, timezone
from typing import Protocol

import httpx
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, field_validator

MAX_BODY_BYTES = 10_000
RATE_LIMIT = 3  # messages
RATE_WINDOW = timedelta(minutes=10)
EMAIL_RE = re.compile(r"^[^@\s<>]{1,64}@[^@\s<>]{1,190}\.[A-Za-z]{2,24}$")

app = FastAPI(title="Ivania Ajidagba portfolio API", docs_url=None, redoc_url=None, openapi_url=None)


# ---------------------------------------------------------------- settings
def env(name: str, default: str = "") -> str:
    return os.environ.get(name, default).strip()


def on_vercel() -> bool:
    return bool(env("VERCEL"))


def allowed_origins() -> set[str]:
    raw = env("ALLOWED_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000,http://localhost:3120,http://127.0.0.1:3120")
    origins = {o.strip().rstrip("/") for o in raw.split(",") if o.strip()}
    vercel_url = env("VERCEL_URL")  # the deployment's own URL, set by Vercel
    if vercel_url:
        origins.add(f"https://{vercel_url}")
    prod = env("VERCEL_PROJECT_PRODUCTION_URL")
    if prod:
        origins.add(f"https://{prod}")
    return origins


# ---------------------------------------------------------------- storage
class Store(Protocol):
    def count_recent(self, ip_hash: str, since: datetime) -> int: ...
    def insert(self, row: dict) -> None: ...
    def latest(self, limit: int) -> list[dict]: ...


class MemoryStore:
    def __init__(self) -> None:
        self.rows: list[dict] = []

    def count_recent(self, ip_hash: str, since: datetime) -> int:
        return sum(1 for r in self.rows if r["ip_hash"] == ip_hash and r["created_at"] >= since.isoformat())

    def insert(self, row: dict) -> None:
        self.rows.append({**row, "id": str(len(self.rows) + 1), "created_at": datetime.now(timezone.utc).isoformat()})

    def latest(self, limit: int) -> list[dict]:
        return sorted(self.rows, key=lambda r: r["created_at"], reverse=True)[:limit]


class SupabaseStore:
    TABLE = "portfolio_messages"

    def __init__(self, url: str, key: str) -> None:
        self.base = url.rstrip("/") + "/rest/v1/" + self.TABLE
        self.headers = {"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json"}

    def count_recent(self, ip_hash: str, since: datetime) -> int:
        r = httpx.head(
            self.base,
            params={"ip_hash": f"eq.{ip_hash}", "created_at": f"gte.{since.isoformat()}", "select": "id"},
            headers={**self.headers, "Prefer": "count=exact"},
            timeout=8,
        )
        r.raise_for_status()
        total = r.headers.get("content-range", "*/0").split("/")[-1]
        return int(total) if total.isdigit() else 0

    def insert(self, row: dict) -> None:
        r = httpx.post(self.base, json=row, headers={**self.headers, "Prefer": "return=minimal"}, timeout=8)
        r.raise_for_status()

    def latest(self, limit: int) -> list[dict]:
        r = httpx.get(
            self.base,
            params={"select": "id,created_at,name,email,message", "order": "created_at.desc", "limit": str(limit)},
            headers=self.headers,
            timeout=8,
        )
        r.raise_for_status()
        return r.json()


_memory = MemoryStore()


def get_store() -> Store | None:
    url, key = env("PORTFOLIO_SUPABASE_URL"), env("PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY")
    if url and key:
        return SupabaseStore(url, key)
    return None if on_vercel() else _memory


# ---------------------------------------------------------------- models
class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: str = Field(min_length=3, max_length=254)
    message: str = Field(min_length=10, max_length=4000)
    website: str = Field(default="", max_length=200)  # honeypot: people never see or fill it

    @field_validator("name", "message")
    @classmethod
    def strip_text(cls, v: str) -> str:
        v = v.replace("\x00", "").strip()
        if not v:
            raise ValueError("This field is required.")
        return v

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        v = v.strip()
        if not EMAIL_RE.match(v):
            raise ValueError("Enter a valid email address.")
        return v


FRIENDLY = {
    "name": "Please tell me your name (up to 100 characters).",
    "email": "Enter a valid email address.",
    "message": "Write a message of at least 10 characters (up to 4,000).",
    "website": "Invalid request.",
}


@app.exception_handler(RequestValidationError)
async def validation_handler(_: Request, exc: RequestValidationError) -> JSONResponse:
    errors: dict[str, str] = {}
    for e in exc.errors():
        field = str(e.get("loc", ["", "body"])[-1])
        errors[field] = FRIENDLY.get(field, "Invalid value.")
    return JSONResponse({"ok": False, "errors": errors}, status_code=400)


# ---------------------------------------------------------------- helpers
def client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for", "")
    return (fwd.split(",")[0].strip() if fwd else "") or (request.client.host if request.client else "unknown")


def hash_ip(ip: str) -> str:
    salt = env("IP_HASH_SALT", "local-dev-salt")
    return hashlib.sha256((salt + "|" + ip).encode()).hexdigest()


def fail(status: int, message: str) -> JSONResponse:
    return JSONResponse({"ok": False, "error": message}, status_code=status)


@app.middleware("http")
async def guard(request: Request, call_next):
    if request.method == "POST":
        size = request.headers.get("content-length")
        if size is None or not size.isdigit() or int(size) > MAX_BODY_BYTES:
            return fail(413, "Message too large.")
        origin = (request.headers.get("origin") or "").rstrip("/")
        if origin and origin not in allowed_origins():
            return fail(403, "Origin not allowed.")
        if not request.headers.get("content-type", "").startswith("application/json"):
            return fail(415, "Send JSON.")
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store"
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


# ---------------------------------------------------------------- routes
@app.get("/api/py/health")
def health() -> dict:
    return {"ok": True, "store": "supabase" if env("PORTFOLIO_SUPABASE_URL") else ("none" if on_vercel() else "memory")}


@app.post("/api/py/contact", status_code=201)
def contact(body: ContactIn, request: Request):
    if body.website:  # a bot filled the hidden field: pretend success, store nothing
        return {"ok": True}
    store = get_store()
    if store is None:
        return fail(503, "Messages are not available right now. Please use WhatsApp or email.")
    ip_hash = hash_ip(client_ip(request))
    try:
        if store.count_recent(ip_hash, datetime.now(timezone.utc) - RATE_WINDOW) >= RATE_LIMIT:
            return fail(429, "You've sent a few messages already. Please try again in a few minutes.")
        store.insert({"name": body.name, "email": body.email, "message": body.message, "ip_hash": ip_hash})
    except httpx.HTTPError:
        return fail(502, "Couldn't save your message. Please try again, or use WhatsApp or email.")
    return {"ok": True}


_failed: dict[str, list[float]] = {}


@app.get("/api/py/inbox")
def inbox(request: Request):
    password = env("INBOX_PASSWORD")
    if len(password) < 16:
        return fail(503, "Inbox is not configured.")
    ip = hash_ip(client_ip(request))
    now = time.time()
    recent = [t for t in _failed.get(ip, []) if now - t < 600]
    if len(recent) >= 5:
        return fail(429, "Too many attempts. Try again later.")
    sent = request.headers.get("authorization", "")
    token = sent[7:] if sent.lower().startswith("bearer ") else ""
    if not hmac.compare_digest(token.encode(), password.encode()):
        _failed[ip] = recent + [now]
        return fail(401, "Wrong password.")
    store = get_store()
    if store is None:
        return fail(503, "Inbox storage is not configured.")
    try:
        return {"ok": True, "messages": store.latest(200)}
    except httpx.HTTPError:
        return fail(502, "Couldn't load messages.")
