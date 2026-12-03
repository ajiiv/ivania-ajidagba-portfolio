# Architecture

```
Browser ──► Vercel CDN ──► Next.js (static pages: /, /inbox)
   │
   └── fetch /api/py/* ──► vercel.json rewrite ──► api/index.py (FastAPI, Python function)
                                                     │
                                                     └── HTTPS (PostgREST, service-role key) ──► Supabase Postgres
                                                                                                  table public.portfolio_messages
```

## Frontend (`app/`, `components/`, `content/`)
- `app/page.tsx` renders every section in order: hero, work, AI, process, skills, experience, contact, footer. Both pages are prerendered as static HTML.
- Content lives in plain TypeScript files (`content/projects.ts`, `content/profile.ts`, `content/site.ts`), so copy changes never touch components.
- Template components are vendored in `components/ui/` and excluded from lint:
  - `halo-ring-hero.tsx`: three.js ring of project screenshots behind the headline
  - `case-stack-scroll.tsx`: GSAP card stack used on large screens in Work
- `components/ai-showcase.tsx`: the AI section, with real ChatBuddy and ClipForge screens in phone and browser frames plus a three-step "how it works".
- Client components: `work-explorer`, `site-nav`, `contact-form`, `inbox`. `lib/use-hydrated.ts` keeps forms disabled until React has hydrated, so a click can't fall back to a plain GET submit.

## Backend (`api/index.py`)
- One FastAPI app with three routes under `/api/py` (see API_DOCUMENTATION.md).
- Storage is behind a small `Store` protocol: `SupabaseStore` in production, `MemoryStore` locally and in tests. On Vercel, missing Supabase settings fail closed (503) instead of silently using memory.
- In development, `next.config.ts` rewrites `/api/py/*` to uvicorn on port 8000. In production, `vercel.json` rewrites it to the Python function.

## Data
`public.portfolio_messages(id uuid, created_at timestamptz, name, email, message, ip_hash)`. Row level security is on with no policies, and `anon`/`authenticated` have no grants, so only the service role (server) can read or write. The table lives in the same Supabase project as Nestwell Realty, under its own name.

## CV
Private and not part of the site. The local, git-ignored `cv/` folder holds the data file, the build script (Markdown, DOCX via npm `docx`, PDF via local Edge) and the original CV.
