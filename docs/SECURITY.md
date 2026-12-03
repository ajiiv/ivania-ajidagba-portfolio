# Security

## What needs protecting
- Visitors' messages (names, emails, text)
- The Supabase service-role key and the inbox password
- Ivania's private email address in git history
- The site itself, against spam, script injection and clickjacking

## Controls
**Contact API**
- Strict validation with length limits; 10 KB body limit; JSON only.
- `Origin` check against an allow-list (the deployment's own URLs plus `ALLOWED_ORIGINS`).
- Rate limit: 3 messages per 10 minutes per IP. IPs are stored only as salted SHA-256 hashes.
- Honeypot field: bots get a fake success and nothing is stored.
- Fails closed on Vercel if storage isn't configured, rather than accepting messages it can't keep.

**Inbox**
- Password sent as a Bearer header, compared in constant time (`hmac.compare_digest`). Must be ≥ 16 characters or the inbox stays closed.
- 5 wrong attempts per IP in 10 minutes locks that IP out.
- The password lives only in page memory: never stored, never in the URL.
- `/inbox` is `noindex, nofollow`. Messages are rendered as text by React, so HTML in a message can't run.

**Database**
- Row level security on, no policies, and no grants to `anon` or `authenticated`. Only the service role (the server) can read or write. Verified live: the public anon key cannot read the table.
- The service-role key exists only in Vercel environment variables, never in the browser bundle.

**Headers (next.config.ts)**
Content-Security-Policy (no `unsafe-eval` in production), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, HSTS. The `X-Powered-By` header is removed.

**Forms before hydration**
Submit buttons stay disabled until React runs, and forms use `method="post"`, so an early click can't leak fields into the URL.

**Repositories**
- Commits use the GitHub noreply address. Older project histories (ChatBuddy, Lash by Rita) were rewritten or republished as clean copies so the personal email doesn't appear.
- Secret scan before every push. `.env*` files are git-ignored (except `.env.example`).

## Known limits
- The inbox lockout counter lives in function memory, so it resets when Vercel starts a new instance. The 16-character minimum password is the main protection.
- Requests without an `Origin` header (e.g. curl) are allowed; the rate limit and validation still apply.

## Recommended for Ivania
- In GitHub settings, turn on "Keep my email addresses private" and "Block command line pushes that expose my email".
- Rotate the 21st.dev API key that was pasted in chat.
- Change the Lash by Rita admin password to at least 12 characters.
