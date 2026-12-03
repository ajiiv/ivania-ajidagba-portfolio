"""Live integration check of SupabaseStore against the real table (opt-in).

  PORTFOLIO_SUPABASE_URL=... PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY=... python tests/integration_supabase.py

Inserts one clearly-labelled row, reads it back, checks the anon key cannot read
the table, then deletes exactly that row. Prints no secrets.
"""

import os
import sys
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

import httpx

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))
from index import SupabaseStore, hash_ip  # noqa: E402

url = os.environ["PORTFOLIO_SUPABASE_URL"]
key = os.environ["PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY"]
store = SupabaseStore(url, key)
marker = f"integration-{uuid.uuid4().hex[:8]}"
ip = hash_ip(marker)

store.insert({"name": "Integration test", "email": "test@example.com", "message": f"Automated check {marker}, safe to delete.", "ip_hash": ip})
print("insert: ok")
n = store.count_recent(ip, datetime.now(timezone.utc) - timedelta(minutes=10))
print("count_recent:", "ok" if n == 1 else f"FAIL ({n})")
rows = [r for r in store.latest(20) if marker in r["message"]]
print("latest:", "ok" if len(rows) == 1 and "ip_hash" not in rows[0] else "FAIL")

anon = os.environ.get("SUPABASE_ANON_KEY")
if anon:
    r = httpx.get(store.base, params={"select": "id", "limit": "1"}, headers={"apikey": anon, "Authorization": f"Bearer {anon}"}, timeout=8)
    print("anon key blocked:", "ok" if r.status_code in (401, 403) or r.json() == [] else f"FAIL {r.status_code}")

r = httpx.delete(store.base, params={"ip_hash": f"eq.{ip}"}, headers=store.headers, timeout=8)
print("cleanup:", "ok" if r.status_code in (200, 204) else f"FAIL {r.status_code}")
