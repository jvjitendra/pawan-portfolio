# Pawan Kumar Verma — Portfolio, KAIRO AI & ATS Resume

Personal branding portfolio website, **KAIRO** conversational AI guide (`/api/kairo`), and single-source **1-page justified ATS-compatible resume** (`PDF` & `DOCX`) for **Pawan Kumar Verma** (`BBA – General Management`, Manipal University Jaipur).

## Highlights
- **Single Source of Truth:** `src/data/profile.ts` drives the React portfolio, KAIRO's grounded knowledge base (`src/data/kairoContext.ts`), and automated PDF/DOCX generation (`scripts/generate_resume.py`).
- **Editorial Design System:** Burnt Orange (`#B85C38`), Warm Ivory (`#F4F0E8`), Deep Charcoal (`#252321`), Soft Sand (`#D9A477`), and White (`#FFFFFF`) with Manrope headings, Inter body text, Framer Motion scroll/timeline choreography, and viewport-replayable counters.
- **KAIRO AI Assistant:** Floating bottom-right assistant powered by a Vercel Serverless Gemini endpoint (`api/kairo.ts` + `src/server/kairoHandler.ts`) with 11-category conversational intent classification, fuzzy typo handling, follow-up context tracking, `500`-char input validation, and IP sliding-window rate limiting.
- **1-Page Justified Resume:** Single-page A4 PDF & DOCX with vector header icons, clickable `tel:`, `mailto:`, and LinkedIn hyperlinks, and verified academic & project metrics.

## Local Development
```bash
npm install
npm run dev              # Start local Vite dev server with /api/kairo middleware
npm run generate:resume  # Regenerate PDF & DOCX resumes from src/data/profile.ts
npm run build            # TypeScript check + production Vite build
```

## Deploy to Vercel
1. Import **`jvjitendra/pawan-portfolio`** in [Vercel New Project](https://vercel.com/new).
2. Vercel auto-detects **Vite** (`vercel.json`: `npm run build`, output directory `dist`, serverless function `api/kairo.ts`).
3. Add environment variable **`GEMINI_API_KEY`** in Vercel Project Settings → Environment Variables (see `.env.example`) for live Gemini streaming.
4. Click **Deploy**, then optionally add the live URL to `contact.portfolioUrl` in `src/data/profile.ts` and run `npm run generate:resume && npm run build`.
