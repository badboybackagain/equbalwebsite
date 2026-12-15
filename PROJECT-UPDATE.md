# Equbal Classes — Phase 02 Upgrade Summary (`PROJECT-UPDATE.md`)

**Local preview URL:** `http://localhost:3000` (not deployed; public production indexing unchanged/pending launch approval).

---

## 1. Changes Implemented

- **Confirmed Brand Identity & Business Facts** (`src/config/site.ts`, `src/lib/schema.ts`):
  - Updated brand identity from `Equbal Maths` to **Equbal Classes** (`equbalmaths.com`), established **2015**, **15 years** of Mathematics teaching experience.
  - Confirmed address: **Opposite Forest County, Gate No. 1, Kharadi, Pune, Maharashtra**.
  - Confirmed contact: **+91 91758 91704** (removed outdated secondary numbers `7030554317` / `9834962187` from website copy and metadata).
  - Confirmed batch cap (**maximum 20 students per batch**), operating timings (**Monday–Saturday 4:00 PM – 9:00 PM**, **Sunday Extra Classes 10:00 AM – 2:00 PM**), enquiry-based fees, and **24-hour** response commitment.
  - Updated CISCE terminology across pages and forms to **ICSE / ISC** (ICSE for Classes 7–10, ISC for Classes 11–12).
  - Removed unconfirmed "Free Demo Class" claims across all CTAs and forms.

- **Design System & Typography Upgrade** (`src/app/globals.css`, `src/app/layout.tsx`, `src/components/Reveal.tsx`):
  - Self-hosted **Satoshi** variable WOFF2 (`public/fonts/Satoshi-Variable.woff2`) with controlled weight hierarchy (`400` body, `500` supporting, `600` headings, `700` selective).
  - Transitioned to a crisp black-and-white editorial palette (`#FFFFFF`, `#F7F7F4`, `#0F1014`, `#E2E1DA`) with thin hairline dividers, subtle graph-paper grids, gentle floating math notation (`∑`, `∫`, `π`, `Δ`, `θ`), scroll reveals, and `prefers-reduced-motion` support.
  - Integrated the circular **Equbal Classes** emblem cleanly in header, footer, and favicon (`src/app/icon.png`) without spreading promotional cyan across the layout.

- **Homepage & New Pages**:
  - **Hero + Immediate Info Strip** (`src/app/page.tsx`): SEO H1 (`Maths Tuition in Kharadi. Built for Understanding, Not Memorising.`), asymmetrical layered real classroom photos, direct phone link, and 5-column business credibility strip in the first two viewports.
  - **Feature → Parent Benefit Grid** & **Problem/Solution** (`The Problem May Not Be This Chapter. It May Be the Previous One.`) + **5-Point Classroom Comparison** (`What Makes a Mathematics-Focused Classroom Different?`).
  - **Academic Results System** (`src/data/results.json`, `src/components/ResultsShowcase.tsx`, `src/app/results/page.tsx`): Structured data for **2022–23**, **2023–24**, **2024–25**, and **2025–26** Class 10 results with year tabs, board filters, separate overall vs individual Mathematics marks (where printed on 2023–24 poster), extracted student portraits, and original poster lightbox viewer.
  - **Weekly Academic System** (`src/components/AcademicSystemSection.tsx`): Interactive 7-step learning/testing workflow, schedule card, and click-to-play classroom video (`preload="none"`).
  - **3-Stage Programme Discovery** (Classes 7–8 Foundations, Classes 9–10 Secondary Boards, Classes 11–12 Senior Boards) + updated dedicated Class 7–12 and Board pages.
  - **Interactive Kharadi Neighbourhood Map** (`src/components/NeighbourhoodMap.tsx`, `src/data/localities.ts`): Kharadi classroom hub + 15 accessible Pune localities with connectivity context and Google Maps directions.
  - **New Pages**: `/results/`, `/about/`, and `/contact/` added and registered in `src/app/sitemap.ts`.

---

## 2. Media Assets Used

- **Logo & Favicon**: Circular emblem cropped from supplied crest (`public/images/equbal-logo.png`, `src/app/icon.png`).
- **Authentic Classroom & Community Photos** (converted to WebP in `public/images/classroom/`):
  - `classroom-focused-study.webp` (Hero primary, video poster)
  - `classroom-exam-supervision.webp` (Hero layered inset)
  - `teacher-senior-students.webp` (Problem/Solution & About page)
  - `equbal-classes-community.webp` (Community/Trust & About page)
- **Classroom Video**: `public/video/classroom-moment.mp4` (1.48 MB, click-to-play with `preload="none"`).
- **Result Posters & Extracted Portraits**:
  - Source posters in `public/images/posters/` (`results-2025-26-cbse.webp`, `results-2024-25.webp`, `results-2022-24.webp`)
  - 67 extracted student portraits in `public/images/achievers/` mapped in `src/data/results.json`.

---

## 3. Before & After UI Screenshots

Captured locally via headless Microsoft Edge (`1440×900` desktop and `390×844` emulated mobile):
- Before (Phase 01 Desktop): `C:\Users\Admin\.gemini\antigravity\brain\9b240bb8-8e05-4ad4-aa3e-26f0dd69315c\scratch\before-desktop.png`
- Before (Phase 01 Mobile crop): `C:\Users\Admin\.gemini\antigravity\brain\9b240bb8-8e05-4ad4-aa3e-26f0dd69315c\scratch\before-mobile.png`
- After (Phase 02 Desktop Homepage): `C:\Users\Admin\.gemini\antigravity\brain\9b240bb8-8e05-4ad4-aa3e-26f0dd69315c\scratch\after-desktop.png`
- After (Phase 02 Mobile 390px Emulated): `C:\Users\Admin\.gemini\antigravity\brain\9b240bb8-8e05-4ad4-aa3e-26f0dd69315c\scratch\after-mobile-true.png`
- After (Phase 02 Results Page): `C:\Users\Admin\.gemini\antigravity\brain\9b240bb8-8e05-4ad4-aa3e-26f0dd69315c\scratch\after-results.png`

---

## 4. SEO & GEO Improvements

- Added `/results/`, `/about/`, and `/contact/` to `src/app/sitemap.ts`.
- Enriched `EducationalOrganization` / `LocalBusiness`, `Person`, `Course`, `WebSite`, and `BreadcrumbList` JSON-LD schemas with confirmed address, phone, opening hours (`Mo-Sa 16:00-21:00`, `Su 10:00-14:00`), founding year (`2015`), and served localities.
- Removed `FAQPage` JSON-LD while retaining direct, crawlable Q&A blocks for parent and AI-search discovery (GEO).
- Preserved clean `robots.txt` and unique canonical/OpenGraph metadata per page.

---

## 5. Conversion Improvements

- Simplified primary enquiry form (`src/components/LeadForm.tsx`) to **Parent name**, **Mobile number**, **Student's class**, **Education board** (required) + **Locality**, **Academic concern** (optional), consent checkbox, and explicit **"We will get back to you within 24 hours."** reassurance.
- Preserved existing durable storage (`src/lib/leads-store.ts`), deduplication, n8n webhook trigger, `/submissions/` dashboard, and CSV export (`src/app/api/submissions/export/route.ts`).
- Added direct click-to-call (`+91 91758 91704`) and WhatsApp links in header, CTA bands, contact section, and 3-action mobile sticky bar.

---

## 6. Actual Test Results (After Final Code Edits)

- `npx tsc --noEmit`: Passed (exit 0).
- `npm run lint`: Passed (0 errors, 0 warnings).
- `npm run build`: Passed — compiled with Next.js 16.5.1 Turbopack, generated all 25 static/partial routes cleanly.
- Production server route check (`next start -p 3198`): All 19 verified routes & static assets (`/`, `/results/`, `/about/`, `/contact/`, `/maths-tuition-kharadi/`, all board and Class 7–12 pages, `/sitemap.xml`, `/robots.txt`, Satoshi WOFF2, logo, video) returned HTTP `200`.
- Production API verification (`next start -p 3198`): Invalid lead returned HTTP `400`; unauthenticated `/api/submissions/` returned HTTP `401`; valid lead without Redis env vars failed closed with HTTP `503`.
- Development lead flow (`http://localhost:3000/api/leads/`): Lead creation returned `ok: true` and duplicate submission returned `duplicate: true`.
- Mobile 390px CDP check (`Emulation.setDeviceMetricsOverride` width `390`): `innerWidth: 390`, `scrollWidth: 390`, 0 overflowing elements.

---

## 7. Remaining Verification Requirements

1. **Google Business Profile Direct Verification**: `https://share.google/bsaMUZrXXHYedpYDX` could not be resolved directly by automated fetch; manually confirm street address spelling, opening hours, map directions, and the live reviews link before going live.
2. **Minor Student Photo & Name Permissions**: Confirm parent/student publication consent for all 67 extracted portraits and names from 2022–26 posters before deploying publicly.
3. **Hostinger storage** — Verify the dedicated external JSON store, the three server settings in the [deployment instructions](README.md), and persistence across releases.
4. **Lighthouse & Live Browser Walkthrough**: Run Lighthouse (Mobile & Desktop) in Chrome DevTools and manually verify video playback, poster modal, and neighbourhood map clicks across tablet/desktop devices.

## Private storage and enquiries

EqubalMaths uses its own private JSON store, admin sessions and n8n delivery settings. All enquiry forms use the shared honeypot and class-specific board options. The server reads the admin verifier from the private credential file beside the lead store. The website opens directly with noindex enabled.
