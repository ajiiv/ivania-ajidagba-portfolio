# Changelog

## 2.1.0 (2026-12-22)
- Nova Space Interiors (concept) replaces Nestwell Realty, whose site is offline.

## 2.0.0 (2026-12-22)
- New look: crumpled grid paper, black and signal red, with Archivo Expanded for headings.
- New hero: "Hi, I'm Ivania", with a ribbon of real project screens spinning through it (`helix-ribbon-hero.tsx`).
- Work is now one carousel (`hero-carousel.tsx`) with the selected project's overview below it. The dealt cards, the draggable card stack and the crystal hero are gone.
- A torn black paper strip with moving text sits between the hero and the work.

## 1.3.0 (2026-12-22)
- Added Kaduna Climate Action Lab (kcalproject.site) to the work section, with real screenshots. Five projects now deal into three columns on wide screens.
- `scripts/capture.mjs` crops full-page captures that exceed the WebP height limit.

## 1.2.0 (2026-12-03)
- Experience is now a scroll-driven slat shutter: earlier social media roles open up to reveal the current freelance web developer role. The bullet-point write-up is gone; education sits in the caption.

## 1.1.0 (2026-12-03)
- AI section now shows ChatBuddy and ClipForge as real screens (phone and browser frames) with a three-step "how it works", replacing the animated chat wall.
- CV removed from the site: no CV section, nav link or downloads. CV files are kept locally and no longer tracked in the public repository.

## 1.0.0 (2026-12-03)
- First release of the portfolio.
- Halo ring hero showing real screenshots of each project; Work section with a card stack on large screens and cards on phones.
- Project overviews for Lash by Rita, Nestwell Realty, ChatBuddy and ClipForge.
- AI section with the assistant wall; process, skills, experience and education sections.
- Updated CV (Markdown, DOCX, PDF) with download links; original CV preserved.
- Contact: WhatsApp, email, GitHub and Instagram icons plus a contact form.
- FastAPI contact API on Vercel with Supabase storage, rate limiting, honeypot, origin check and a password-protected inbox.
- Security headers, API and browser tests, documentation.
