# Ivania Ajidagba · Portfolio

Portfolio and personal-brand site for **Ivania Ajidagba**, Web Developer & DevOps Practitioner.
It shows four projects (Lash by Rita, Nestwell Realty, ChatBuddy, ClipForge), an AI section, skills, experience, a downloadable CV and a contact form backed by a small Python API.

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, three.js (halo ring hero), GSAP (project stack)
- **Backend:** FastAPI as one Vercel Python function (`api/index.py`), messages stored in Supabase Postgres
- **CV:** one data file (`cv/cv-data.mjs`) builds the Markdown, DOCX and PDF versions

## Run locally

```bash
npm install
python -m venv .venv && .venv/Scripts/pip install -r requirements-dev.txt   # macOS/Linux: .venv/bin/pip

# terminal 1: API on :8000 (in-memory store when Supabase vars are absent)
cd api && INBOX_PASSWORD=local-inbox-password-0123 ../.venv/Scripts/python -m uvicorn index:app --port 8000

# terminal 2: site on :3000 (dev rewrites /api/py/* to :8000)
npm run dev
```

Open http://localhost:3000. Use `localhost`, not `127.0.0.1`: Next dev blocks cross-origin dev assets.

## Tests

```bash
.venv/Scripts/python -m pytest -q tests/test_api.py                          # API, 21 tests
BASE_URL=http://localhost:3000 INBOX_PASSWORD=local-inbox-password-0123 node tests/e2e.mjs   # browser, 36 checks
python tests/integration_supabase.py                                         # optional, live Supabase (needs env vars)
npx eslint . && npx tsc --noEmit && npm run build
```

The e2e script submits the contact form, so it refuses to run against a `vercel.app` URL.

## Rebuild the CV

```bash
node cv/build-cv.mjs   # writes cv/Ivania_Ajidagba_CV.{md,docx,pdf} and copies PDF/DOCX into public/cv/
```

The PDF is printed with local Edge or Chrome. The original CV is kept unchanged in `cv/original_cv/`.

## Refresh project screenshots

```bash
node scripts/capture.mjs   # captures live sites into public/work/<slug>/
```

## Environment variables

See [.env.example](.env.example). Never commit real values. Set them in Vercel under Project → Settings → Environment Variables.

## Docs

| File | What it covers |
| --- | --- |
| [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) | Goals, audience, confirmed facts and rules |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How the pieces fit together |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Colours, type, motion, components |
| [docs/PROJECT_INVENTORY.md](docs/PROJECT_INVENTORY.md) | The projects shown and how each is described |
| [docs/CV_CHANGELOG.md](docs/CV_CHANGELOG.md) | What changed from the original CV and why |
| [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) | Endpoints, errors, limits |
| [docs/SECURITY.md](docs/SECURITY.md) | Threat model and controls |
| [docs/TEST_REPORT.md](docs/TEST_REPORT.md) | Latest test and audit results |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Vercel and Supabase setup |
| [CHANGELOG.md](CHANGELOG.md) · [TASKS.md](TASKS.md) | History and open work |
