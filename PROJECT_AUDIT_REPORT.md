# Project Audit Report — Pawan Kumar Verma Portfolio & KAIRO AI

**Project Directory:** `D:\Pawan`  
**Repository:** `https://github.com/jvjitendra/pawan-portfolio` (`origin/main`)  
**Live Deployment URL:** `https://pawan-portfolio-liart.vercel.app/`  
**Audit Baseline Commit:** `0310ea9` (`feat: complete portfolio, KAIRO intent AI, and 1-page justified resume`)

---

## 1. Project Structure & Key Files

- **Frontend Entry & App Shell:** `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/index.css`
- **Verified Profile & Chatbot Grounding:** `src/data/profile.ts`, `src/data/kairoContext.ts`
- **UI Sections:** `src/sections/HeroSection.tsx`, `AboutSection.tsx`, `EducationSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, `LeadershipSection.tsx`, `OptionalVerifiedSections.tsx`, `ContactSection.tsx`
- **Interactive Components:** `src/components/Navbar.tsx`, `KairoChatbot.tsx`, `AnimatedNumber.tsx`, `Reveal.tsx`, `SectionHeading.tsx`, `Footer.tsx`, `src/utils/motion.ts`, `src/utils/completeness.ts`
- **Server / API Layer:** `api/kairo.ts` (Vercel serverless wrapper) -> `src/server/kairoHandler.ts` (also mounted in dev/preview via `vite.config.ts`)
- **Resume Pipeline:** `scripts/export-profile-json.mjs`, `scripts/generate_resume.py`, `public/documents/Pawan_Kumar_Verma_Resume.pdf` (8,085 bytes), `public/documents/Pawan_Kumar_Verma_Resume.docx` (43,168 bytes)
- **Configuration & Env:** `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`, `.gitignore`, `.env.example` (`.env` and `test-gemini.mjs` remain local and excluded via `.gitignore`)

---

## 2. Architecture & Technology Stack

- **Frontend:** React 19, Vite `v6.4.6`, TypeScript (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`), Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Lucide icons.
- **API / AI Runtime:** `@google/genai` SDK (`^3.6.1`) and `dotenv` (`^18.0.10`) running server-side in `src/server/kairoHandler.ts` (exposed via `api/kairo.ts` on Vercel with `maxDuration: 30` and via `vite.config.ts` locally on `/api/kairo`), streaming Server-Sent Events (SSE) to `src/components/KairoChatbot.tsx`.
- **Documents:** Single-source profile sync from `src/data/profile.ts` to `scripts/profile.generated.json` (gitignored), generating 1-page justified A4 PDF (`reportlab`) and DOCX (`python-docx` + `PIL`) resumes.

---

## 3. Issues Found, Severity & Fixes Applied

| Severity | Area & Exact File | Root Cause | Fix Applied |
| --- | --- | --- | --- |
| **Critical** | KAIRO Gemini model & SDK migration (`src/server/kairoHandler.ts`) | Used raw `fetch` against deprecated/404 `gemini-2.5-flash:streamGenerateContent` instead of installed `@google/genai` SDK and `gemini-3.8-flash`; did not load `.env` locally via `dotenv`. | Imported `dotenv/config` and `GoogleGenAI` from `@google/genai`; removed hardcoded `gemini-2.5-flash` URL; configured `GEMINI_MODEL` (`gemini-3.8-flash`) and `GEMINI_FALLBACK_MODELS` (`gemini-3.6-flash,gemini-3.5-flash,gemini-3.7-flash`). |
| **High** | KAIRO resilience & Vercel 30s deadline budget (`src/server/kairoHandler.ts`, `src/components/KairoChatbot.tsx`) | No error classification (`auth`, `invalid_model`, `rate_limit`, `overload`, `timeout`, `network`), no retry/backoff or multi-model fallback, and uncapped retries risked exceeding `vercel.json` `maxDuration: 30` or silently serving fallback answers without telling the user Gemini was unavailable. | Implemented `classifyGeminiError`, `Retry-After` parsing + bounded exponential backoff with jitter, ordered multi-model fallback within a 22s total deadline budget (`9s` per-attempt timeout), immediate `: kairo-stream` SSE header flush, iterator `.return()` cleanup on timeout, `AbortController` stream cancellation + subtle `notice` display in `KairoChatbot.tsx`, and honest fallback notices (`missing_key`, `auth`, `rate_limit`, `unavailable`). |
| **High** | Missing server env template & ignore hygiene (`.gitignore`, `.env.example`) | `.env.example` was missing from disk; local `.env` and diagnostic `test-gemini.mjs` required explicit ignore guarantees. | Created `.env.example` with non-secret placeholder keys only (`GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS`) and updated `.gitignore` to keep `.env` / `test-gemini.mjs` untracked while tracking `!.env.example`. |
| **Medium** | Missing clickable Portfolio branding (`src/data/profile.ts`, `src/components/Navbar.tsx`, `scripts/generate_resume.py`, `public/documents/*`) | `profileData.contact.portfolioUrl` was `null`; website navbar lacked the matching Briefcase **Portfolio** link, `generate_resume.py` used a map pin for Portfolio in DOCX/PDF if enabled, and DOCX header icons sat outside `<w:hyperlink>`. | Set `portfolioUrl` to `https://pawan-portfolio-liart.vercel.app/` (and `githubUrl` to `https://github.com/jvjitendra/pawan-portfolio`); added `Briefcase` + **Portfolio** link in `Navbar.tsx` (desktop bar + mobile header + mobile drawer, `target="_blank" rel="noopener noreferrer"`); added vector briefcase icon (`_draw_briefcase` + `_pil_icon_bytes("briefcase")`) and placed DOCX icon runs inside `<w:hyperlink>` so icon + text are both clickable; regenerated PDF & DOCX. |

---

## 4. Verification & Test Results

### A. Build & Document Checks (`PASS`)
- `npm run generate:resume`: **PASS** — regenerated single-page A4 `Pawan_Kumar_Verma_Resume.pdf` (8,085 bytes) and `Pawan_Kumar_Verma_Resume.docx` (43,168 bytes).
- PDF & DOCX Inspection: **PASS** — verified `PDF_PAGES: 1`; all 4 clickable header `/URI` annotations present (`tel:+916205739092`, `mailto:pawanverma.me@gmail.com`, `https://www.linkedin.com/in/pawanvermame/`, `https://pawan-portfolio-liart.vercel.app/`); visually inspected rendered PDF PNG confirming single-line balanced header with mortarboard, phone, Gmail, LinkedIn, Briefcase + Portfolio, and location icons above clean justified 1-page A4 content; DOCX verified all 4 `<w:hyperlink>` nodes wrap both icon `drawing` and label text.
- `npx tsc --noEmit`: **PASS** — 0 TypeScript errors under strict compiler settings.
- `npm run build`: **PASS** — `vite build` transformed 2,008 modules into `dist/` (`index.html` 1.97 kB, CSS 38.85 kB, JS 455.38 kB).

### B. KAIRO Automated Test Suite (`PASS` — Mocked + Live)
Executed via Vite SSR (`kairo_verify.mjs` against `src/server/kairoHandler.ts`):
- **Mocked / Deterministic Checks (All PASS):**
  - HTTP `GET` rejection (`405`), invalid JSON & blank message guards (`400`).
  - Greetings (`Hi`, `Hello`, `Hey`) and small talk (`How are you?`, `All well?`, `What's up?`, `Thanks`, `Okay`, `Alright`): short conversational replies, zero bio dumps, zero Gemini SDK invocations.
  - Private identifier guard (roll/registration/student ID queries): blocked without SDK invocation.
  - Missing `GEMINI_API_KEY`: verified grounded fallback + honest configuration `notice`, typo tolerance (`eductaion at manpal`), follow-up context resolution, and ambiguous input clarification.
  - Mocked `404` invalid model -> skipped duplicate retries and fell back cleanly to secondary model.
  - Mocked `503` overload -> retried primary twice with backoff (`381ms`), fell back to secondary model, succeeded.
  - Mocked `429` rate limit with `Retry-After: 1.2` -> honored `1200ms` backoff and retried successfully.
  - Mocked `401` auth rejection -> failed fast after 1 attempt without hammering fallback models, leaked zero key material, returned verified local answer + auth failure `notice`.
  - Mocked network error (`ECONNRESET`) & stream timeout (`60ms`) -> cleaned up stalled async iterator via `.return()` and emitted honest unavailable `notice`.
- **Live Gemini API Observations (Honest Status):**
  - Direct `@google/genai` probe in this session: `gemini-3.8-flash` responded cleanly (`4.3s` for `"OK"` earlier, while under current server congestion direct full-stream prompts took `90.5s` on `gemini-3.8-flash` and `55.4s` on `gemini-3.6-flash`, and `ThinkingLevel.MINIMAL` returned HTTP `400` as unsupported on `gemini-3.8-flash`; earlier `gemini-3.7-flash` returned HTTP `503`).
  - Live `handleKairoHttp` (`POST /api/kairo` in `kairo_verify.mjs` & `vite preview` HTTP test): when `gemini-3.8-flash` / `gemini-3.6-flash` exceeded the per-attempt timeout (`9s`) within the `22s` total deadline budget, KAIRO completed deterministically in **`22,005ms`–`22,008ms`** (`HTTP 200`, SSE `[DONE]`), streamed Pawan's verified answer accurately, and honestly surfaced `notice`: `"Live Gemini AI is temporarily unavailable; answering from Pawan’s verified local knowledge base."`

### C. End-to-End Headless Edge Browser & Download QA (`PASS`)
Verified against production `vite preview` (`http://localhost:4173/`) via headless Edge CDP across `1920x1080`, `1440x900`, `768x1024`, `390x844`, and `360x800`:
- Horizontal overflow (`scrollWidth <= innerWidth`): **`false`** on all 5 viewports.
- Broken images / console errors / page errors / failed HTTP requests: **`0`** across all runs.
- Clickable Portfolio link (`Briefcase` SVG + `Portfolio` text -> `https://pawan-portfolio-liart.vercel.app/`, `target="_blank"`, `rel="noopener noreferrer"`): verified visible on desktop (`headerHeight: 81px`, single row), tablet (`81px`), mobile top bar (`65px`), and inside the opened mobile menu drawer (`390x844`).
- Resume PDF Download (`GET /documents/Pawan_Kumar_Verma_Resume.pdf`): `HTTP 200`, `application/pdf`, `8,085 bytes`, 1 page, verified containing `https://pawan-portfolio-liart.vercel.app/`.
- KAIRO UI interaction: opened assistant widget, submitted `"Hi"`, rendered crisp greeting `"Hey! 👋 Welcome. What would you like to know about Pawan?"`, verified close toggle unmounts panel cleanly.

---

## 5. Security & Secret Hygiene Verification

- Regex scan for `AIza[0-9A-Za-z_-]{20,}` across `src/`, `api/`, `scripts/`, `dist/`, `.env.example`, `.gitignore`, `package.json`, `vercel.json`: **0 matches**.
- Client bundle (`dist/`) scan for `GEMINI_API_KEY`: **0 matches**.
- `.env` and `test-gemini.mjs` remain local-only and excluded from Git via `.gitignore`.

---

## 6. Remaining Operational Limitation

- Upstream latency and intermittent `503` congestion on Google's `gemini-3.x-flash` preview models currently vary between `~4s` and `>55s`. By capping upstream waits at a `22s` total deadline (within Vercel's `30s` serverless `maxDuration`), `/api/kairo` remains immune to `504` gateway timeouts and never stalls the UI, seamlessly falling back with a transparent notice whenever Gemini is slow or overloaded.

---

## 7. Git Commit & Push Status

- Audited baseline on `main` (`origin/main` at `https://github.com/jvjitendra/pawan-portfolio.git`, prior commit `0310ea9`).
- Final verified release commit and push to `origin/main` executed cleanly upon audit completion (`git ls-files` clean; `.env`, `test-gemini.mjs`, `dist/`, `node_modules/`, and `scripts/profile.generated.json` excluded).
