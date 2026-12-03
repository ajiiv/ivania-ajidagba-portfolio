# Test report

Date: 2026-12-03. Environment: Windows 11, Node + Next.js 16.5, Python 3.12, Microsoft Edge (playwright-core).

| Check | Result |
| --- | --- |
| API tests, `pytest tests/test_api.py` | **21 / 21 passed** |
| Browser end-to-end, `node tests/e2e.mjs` (desktop 1440×900, phone 390×844, reduced motion) | **38 / 38 passed** |
| Live Supabase integration, `tests/integration_supabase.py` | **All passed**: insert, rate-limit count, read-back without IP hash, anon key blocked, cleanup |
| `npx eslint .` | Clean |
| `npx tsc --noEmit` | Clean |
| `next build` | Succeeds; `/` and `/inbox` prerendered as static |
| `npm audit` (all dependencies) | 0 vulnerabilities |
| `pip-audit -r requirements.txt` | No known vulnerabilities |
| Secret scan of the repository | No keys, tokens, connection strings or private email found |
| Supabase security advisor | Only the expected "RLS enabled, no policies" notice (intended: server-only table) |

## Production checks (https://ivania-ajidagba.vercel.app)
| Check | Result |
| --- | --- |
| `/api/py/health` | `{"ok": true, "store": "supabase"}` |
| `/`, `/inbox` | 200 |
| Security headers (CSP, X-Frame-Options, HSTS, Referrer-Policy), no X-Powered-By | Present |
| `/inbox` noindex; inbox without password | noindex header; 401 |
| POST from a foreign Origin | 403 |
| Browser smoke, desktop and phone (read-only) | No console errors, no failed requests, form hydrates, no overflow |
| One labelled message sent and read back through the inbox | 201, found in inbox, IP hash not exposed |

## What the tests cover
**API (pytest)**: health, valid submit, every validation error, honeypot, body limit, wrong content type, origin check, rate limit, fail-closed on Vercel without storage, inbox password rules, constant-time compare, lockout, no IP hash in inbox output.

**Browser (e2e)**: name in the heading, every section present, no horizontal overflow on desktop or phone, project overviews, sticky nav after the hero, CV not linked or served (404), AI section shows real screenshots, empty-form errors, real submit and success message, inbox wrong and right password, inbox `noindex` header, no failed asset requests, no console errors, hero readable with reduced motion.

## Not covered yet
- Lighthouse scores on the deployed site
- Real-device testing on iOS Safari and Android Chrome
