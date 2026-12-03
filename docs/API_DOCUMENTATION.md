# API documentation

Base path: `/api/py`. JSON in, JSON out. Every response carries `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`. Interactive docs (`/docs`, `/openapi.json`) are switched off.

## GET /api/py/health
Liveness check.
```json
{ "ok": true, "store": "supabase" }
```
`store` is `supabase`, `memory` (local) or `none` (on Vercel without Supabase settings).

## POST /api/py/contact
Saves a contact-form message.

Request (`Content-Type: application/json`, body ≤ 10,000 bytes):
```json
{ "name": "Ada", "email": "ada@example.com", "message": "I need a booking site…", "website": "" }
```
| Field | Rules |
| --- | --- |
| name | 1–100 characters after trimming |
| email | 3–254 characters, `local@domain.tld` shape |
| message | 10–4,000 characters after trimming |
| website | Honeypot. Must be empty. If filled, the API answers `200 {"ok": true}` and stores nothing |

Responses:
| Status | Body | When |
| --- | --- | --- |
| 201 | `{"ok": true}` | Saved |
| 400 | `{"ok": false, "errors": {"email": "Enter a valid email address."}}` | Validation failed (one friendly message per field) |
| 403 | `{"ok": false, "error": "Origin not allowed."}` | `Origin` header not in the allowed list |
| 413 | `{"ok": false, "error": "Message too large."}` | No `Content-Length`, or over 10,000 bytes |
| 415 | `{"ok": false, "error": "Send JSON."}` | Not `application/json` |
| 429 | `{"ok": false, "error": "…try again in a few minutes."}` | More than 3 messages in 10 minutes from the same (hashed) IP |
| 502 | `{"ok": false, "error": "Couldn't save your message…"}` | Supabase unreachable |
| 503 | `{"ok": false, "error": "Messages are not available right now…"}` | Storage not configured on Vercel |

## GET /api/py/inbox
Lists the latest 200 messages, newest first. Used by the `/inbox` page.

Header: `Authorization: Bearer <INBOX_PASSWORD>`

| Status | When |
| --- | --- |
| 200 | `{"ok": true, "messages": [{"id", "created_at", "name", "email", "message"}]}` (the IP hash is never returned) |
| 401 | Wrong or missing password |
| 429 | 5 wrong passwords from the same IP within 10 minutes |
| 502 | Supabase unreachable |
| 503 | `INBOX_PASSWORD` unset or shorter than 16 characters, or storage not configured |

## Environment variables
| Name | Required | Purpose |
| --- | --- | --- |
| PORTFOLIO_SUPABASE_URL | Production | Supabase project URL |
| PORTFOLIO_SUPABASE_SERVICE_ROLE_KEY | Production | Server-only key for the messages table |
| INBOX_PASSWORD | For /inbox | ≥ 16 characters |
| IP_HASH_SALT | Production | Salt for hashing IPs |
| ALLOWED_ORIGINS | Optional | Extra allowed origins; the deployment and production URLs are added automatically |
