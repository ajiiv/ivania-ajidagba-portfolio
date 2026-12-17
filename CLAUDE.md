# CLAUDE.md

Guidance for Claude Code working in this repository.

## What this repo is

Portfolio and personal-brand site for **Ivania Ajidagba** (Web Developer & DevOps Practitioner),
plus a small Python API behind the contact form. Deployed on Vercel from `master` —
anything merged to `master` ships, so treat it as production.

## Starting a new project or feature

When starting a new website or software project in this repository, follow
[Claude-Code-Project-Workflow-Template.md](./Claude-Code-Project-Workflow-Template.md):

1. Capture the project brief and inspect the repository before editing.
2. Present a phased plan and wait for approval before implementation.
3. Implement one approved milestone at a time and validate each milestone.
4. Finish with a review against the agreed acceptance criteria.
5. Before adding any new UI component, ask whether to pull one from 21st.dev
   (`mcp__21st__search` → `get_component`) or whether Ivania will supply it.
   Don't invent a component when a catalog one or a provided one is expected.

For focused bug fixes or small changes, keep the work appropriately scoped rather than
applying the full project-start workflow.

## Stack

- **Next.js 16.5**, App Router, `cacheComponents` and `partialPrefetching` enabled
- **React 19.3**, TypeScript (strict), **Tailwind CSS v4** — CSS-first, there is **no
  `tailwind.config.*`**; design tokens live in [app/globals.css](app/globals.css)
- **shadcn 4.23.1** (local dep), style `base-nova`, config in [components.json](components.json)
- **Animation:** GSAP + ScrollTrigger, `motion` (Framer Motion v14), three.js (halo ring hero)
- **Backend:** FastAPI in [api/index.py](api/index.py), one Vercel Python function,
  all routes under `/api/py/*`; messages stored in Supabase Postgres

Next.js here has breaking changes versus older training data. Read the relevant guide in
`node_modules/next/dist/docs/` before writing Next.js code — see [AGENTS.md](./AGENTS.md).

## Commands

[README.md](./README.md) is canonical for setup, local run, and tests — read it rather than
guessing, and update it there instead of duplicating commands here.

Before finishing any change, run the smallest relevant checks:

```bash
npx eslint . && npx tsc --noEmit && npm run build
.venv/Scripts/python -m pytest -q tests/test_api.py    # only if api/ changed
```

`tests/e2e.mjs` submits the real contact form and refuses to run against a `vercel.app`
URL — run it against `localhost:3000` only, never production.

## Conventions

- **Copy and data live in [content/](content/)** (`profile.ts`, `projects.ts`, `site.ts`).
  Don't hardcode page copy, project details, or contact info inside components.
- **Shared primitives in `components/ui/`**, feature components one level up in `components/`.
- Add shadcn components with `npx shadcn add <name>` — use the local 4.23.1 CLI, not
  `shadcn@latest`. **Never run `shadcn init`**: it overwrites `components.json` and rewrites
  the custom tokens in `app/globals.css`.
- Use the existing tokens (`--color-iris`, `--color-coral`, `--color-ink`, `--color-mist`,
  `--ease-out-soft`, `--font-heading`, …) rather than introducing new hex values.
- Respect `prefers-reduced-motion` in every animation; `lib/use-hydrated.ts` exists for
  animation that must wait for hydration.

## Guardrails

- **CSP is strict and set in [next.config.ts](next.config.ts).** Any external script, image,
  font, or API origin needs its directive updated there or it will silently fail in production.
- **The CV is never published on the site.** `cv/` (the .docx/.pdf builds and build scripts)
  is git-ignored, and there must be no CV section, link or download anywhere on the site.
  The text of the current CV is kept below under *Current CV* as working reference only —
  that does not make it site content.
- **Never expose the Supabase service-role key to the client**, and never prefix a secret with
  `NEXT_PUBLIC_`. See [.env.example](.env.example).
- `/inbox` is password-gated and `noindex` — keep it that way.
- Don't commit real `.env` files or anything from `cv/`.

## Current CV (reference)

The canonical source is `cv/Ivania_Ajidagba_CV_CommonsHub.md` (git-ignored, built from
`cv/cv-data.commons-hub.mjs`). This copy is here so work in the repo can be checked against it
without reading the private folder. **It is still never linked, published or downloadable from the
site** — see Guardrails. If the CV changes, update it here in the same change.

> **Ivania Ajidagba** — Web Developer & DevOps Practitioner · Social Media & Content
> Kaduna, Nigeria · +234 70 4753 5198 (WhatsApp) · ajidagabivan@gmail.com · github.com/ajiiv ·
> ivania-ajidagba.vercel.app

**Profile.** Web developer and DevOps practitioner who builds booking, enquiry and admin systems end
to end, then tests, secures and deploys them. Works in Python (FastAPI) and JavaScript (Node.js,
Express, Next.js) with PostgreSQL on Supabase and Neon, shipping through GitHub and Vercel. Also
builds AI assistants on the Claude API that answer from a site's own content. Before development,
managed social media, graphics and video for arts, culture and fashion brands — so the content and
community side of a project is covered as well as the technical side.

**Technical skills**

- **Languages:** Python, JavaScript, TypeScript, HTML, CSS, SQL
- **Backend & data:** FastAPI, Node.js, Express, REST APIs, booking and enquiry flows, form
  validation, admin authentication, PostgreSQL, Supabase, Neon
- **DevOps:** Git, GitHub, Vercel deployments from Git, preview and production environments,
  environment variables and secrets, secret scanning before a repo goes public
- **Testing & security:** pytest (API, security and browser tests), Playwright, rate limiting,
  input validation, security reviews
- **AI development:** Claude API, AI-assisted development with Claude Code, BM25 site search for AI
  answers, site crawling
- **Frontend:** Responsive mobile-first layouts, accessibility, reduced-motion support, interactive
  UI (calendars, galleries, filters), Next.js, React, Tailwind CSS
- **Creative & marketing:** Social media strategy, content planning and community engagement,
  digital storytelling, graphic design (Photoshop, Illustrator, Canva), video editing (Premiere Pro,
  CapCut)

**Experience**

*Freelance Web Developer & DevOps Practitioner — Self-employed, Kaduna · 2025 – present*

- **Lash by Rita** (paying client): designed, built and deployed a booking website end to end.
  Clients choose a service, location, day and time on a live schedule calendar; bookings are written
  to PostgreSQL on Supabase and confirmed over WhatsApp, behind a password-protected admin page with
  a bookings calendar and message inbox.
- Wrote that site's pytest API, security and browser suite and ran it before every release; added
  rate limiting and input validation, kept secrets in environment variables, and checked each change
  on a Vercel preview before production.
- **Nestwell Realty**: listings website with Express and Supabase covering four cities, with search
  and filters, galleries and maps, and enquiry and viewing forms saved to the database with an admin
  view. Deploys automatically from GitHub to Vercel.
- **ChatBuddy**: AI assistant that crawls a website of up to 3,000 pages, ranks passages with BM25
  search and answers through the Claude API with a link back to the source page. Embeds on an
  existing site with one line of code.
- **ClipForge** (collaboration): tests and helps improve an AI video clipping tool built on the
  Claude API, Whisper transcription and FFmpeg rendering.
- Built and maintains this portfolio in Next.js and TypeScript with a Python (FastAPI) contact API
  on Vercel.

*Social Media Manager & Content Creator — Duniate Culture, Nigeria*

- Developed and managed social media campaigns promoting African arts and culture.
- Grew social media engagement by 70% through content planning and community interaction.
- Created graphics, videos and articles for the organisation's channels.
- Supported digital storytelling around the organisation's mission, including awareness and
  fundraising work.

*Social Media & Digital Content Specialist — Indigo Jerseys, USA (remote)*

- Designed promotional graphics and edited videos for brand marketing.
- Managed social media pages with consistent brand messaging and collaborated on creative campaigns.
- Optimised content for reach and audience growth.

**Projects.** Lash by Rita (booking site, live) · Nestwell Realty (listings site, live) · ChatBuddy
(AI site assistant) · this portfolio.

**Education.** BSc Chemistry, Kaduna State University, 2019 – 2024.

Available for freelance, contract, remote or full-time work.

**Not on the CV, on purpose:** "viral campaigns" at Indigo Jerseys was softened; prompt caching in ChatBuddy was left out because it was never tested live. Never add a
claim, employer, date or metric that is not already in `cv/`. The Duniate "70% engagement"
figure was confirmed by Ivania on 16 Dec 2026 and is now on the CV; how it was measured is not
recorded, so don't restate it with a method or a date range.

## Docs

[docs/](docs/) holds `ARCHITECTURE.md`, `API_DOCUMENTATION.md`, `DESIGN_SYSTEM.md`,
`SECURITY.md`, `DEPLOYMENT.md`, `PROJECT_BRIEF.md`, `PROJECT_INVENTORY.md`, `TEST_REPORT.md`.
Check the relevant one before changing behaviour it documents, and update it in the same change.
