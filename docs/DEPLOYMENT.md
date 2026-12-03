# Deployment

## Vercel
- Project: `ivania-ajidagba` → https://ivania-ajidagba.vercel.app
- Framework preset: Next.js. Build command `next build`. The Python function `api/index.py` is detected automatically from `requirements.txt`.
- `vercel.json` rewrites `/api/py/(.*)` to the function and caps it at 10 seconds.
- Deploys from the GitHub repository `ajiiv/ivania-ajidagba-portfolio` (`master` → production, other branches → previews).

### Environment variables (Production and Preview)
`PORTFOLIO_SUPABASE_URL`, `PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY`, `INBOX_PASSWORD`, `IP_HASH_SALT`, `ALLOWED_ORIGINS`. See `.env.example`. Change them in Project → Settings → Environment Variables, then redeploy.

## Supabase
Table `public.portfolio_messages`, created by migrations in the shared project:
```sql
create table public.portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 4000),
  ip_hash text not null check (char_length(ip_hash) = 64)
);
create index portfolio_messages_ip_recent on public.portfolio_messages (ip_hash, created_at desc);
alter table public.portfolio_messages enable row level security;
revoke all on public.portfolio_messages from anon, authenticated;
grant select, insert, delete on public.portfolio_messages to service_role;
```

## Checks after each deploy
1. `GET /api/py/health` returns `{"ok": true, "store": "supabase"}`.
2. The home page loads with no console errors; CV links download.
3. Send one real message from the site, then open `/inbox` and confirm it arrived. Don't run `tests/e2e.mjs` against production.

## Rollback
Vercel → Deployments → pick the last good deployment → Promote to Production.
