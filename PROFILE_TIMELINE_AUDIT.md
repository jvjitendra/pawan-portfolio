# Profile Timeline, Factual Accuracy & KAIRO Knowledge Audit

**Subject:** Pawan Kumar Verma Portfolio (`D:\Pawan`)  
**Audit Reference Date:** 2026-11-28 (November 2026)  
**Live Portfolio URL:** `https://pawan-portfolio-liart.vercel.app/`  
**Repository:** `https://github.com/jvjitendra/pawan-portfolio`

---

## 1. Executive Summary

A full factual timeline, content-quality, resume, and AI knowledge-base audit was completed across `D:\Pawan` using the uploaded source artifacts in the conversation artifact directory and the current portfolio codebase. All public portfolio sections, generated PDF/DOCX resumes, HTML meta tags, and KAIRO conversational/Gemini endpoints were unified onto a single source of truth ([src/data/verifiedProfile.ts](file:///D:/Pawan/src/data/verifiedProfile.ts)), while removing stale "currently pursuing" wording and prohibited public disclaimer labels (`Verified Performance`, `Subject to Official Verification`, etc.).

> Confidentiality & Security Note: Private academic roll/registration numbers visible inside uploaded academic PDF front pages and local `.env` API credentials remain strictly excluded from all public files, audit tables, and commits.

---

## 2. Authoritative Education Timeline (Reference Date: Nov 2026)

| Level | Program & Institution | Period | Current Status (Nov 2026) | Result / Score | Source Basis |
| --- | --- | --- | --- | --- | --- |
| **Undergraduate** | Bachelor of Business Administration (BBA) — General Management (Online Mode), Manipal University Jaipur (Directorate of Online Education) | **July 2023 – October 2026** | **Course Completed · Six Semesters** (past tense; formal convocation/certificate issuance dates not separately documented) | **8.32 / 10 Calculated Cumulative SGPA** (SGPA terminology preserved; no official consolidated CGPA transcript uploaded) | LinkedIn Education screenshot (`media_1795793060235_401f9d95.png`) & portfolio records |
| **Senior Secondary (Class XII)** | Arts / Humanities — B.D.A. Inter College, Pichhri, Bermo (JAC Ranchi) | **April 2021 – May 2023** | **Passed 2023** | **First Division · 342 / 500 (68.4%)** | LinkedIn Education screenshot (First Division) & user portfolio records (`342/500 · 68.4%`) |
| **Secondary (Class X)** | General Studies — Bharat Singh Public School, Bermo, Bokaro (CBSE) | **April 2013 – April 2020** | **Passed 2020** | **62.8%** | LinkedIn Education screenshot & portfolio records |

---

## 3. Source-of-Truth Verification Summary (`FACT-001` – `FACT-017`)

The internal registry (`internalVerificationFactTable` in [src/data/verifiedProfile.ts](file:///D:/Pawan/src/data/verifiedProfile.ts)) tracks each profile claim by verification status and is tree-shaken out of public client bundles:

- **Verified (`VERIFIED`)**:
  - **Identity & Location (`FACT-001`)**: Pawan Kumar Verma, Ranchi, Jharkhand, India.
  - **BBA Program & Timeline (`FACT-002`)**: Online BBA in General Management at Manipal University Jaipur, July 2023 – October 2026.
  - **Class XII Stream & Division (`FACT-005`)**: JAC Ranchi, Arts / Humanities, B.D.A. Inter College, Pichhri, Bermo, April 2021 – May 2023, First Division.
  - **Class X Result (`FACT-007`)**: CBSE, General Studies, Bharat Singh Public School, April 2013 – April 2020, 62.8%.
  - **OnePlus Marketing Study (`FACT-009`)**: `DBB1206` Marketing Management term paper (`15 pp.`), covering 4Ps, SWOT, `$600–$800` Flagships, 2020 Nord (`$300–$500`), `~$150` Buds Pro, `~2,000` global retail stores, `~1,000` service centers (undated academic coursework).
  - **Corporate Employment & Internships (`FACT-010`)**: None (`0` corporate jobs, `0` formal internships; early-career graduate candidate).
  - **Skills & Tools (`FACT-012`)**: Intermediate MS Excel, MS Word, MS PowerPoint, Digital Documentation, Business Administration & Operations, Marketing Management, Financial Management & Accounting, HR Management, Organizational Behaviour, Business Analytics & MIS, E-Commerce & CRM, and Entrepreneurship.
  - **Languages (`FACT-013`)**: Hindi (Native Proficiency) and English (Fluent Proficiency).
  - **Contact & Portfolio URLs (`FACT-016`)**: `pawanverma.me@gmail.com`, `+91 6205739092`, `linkedin.com/in/pawanvermame`, `https://pawan-portfolio-liart.vercel.app/`, `https://github.com/jvjitendra/pawan-portfolio`.
  - **Confidentiality Guard (`FACT-017`)**: Private university roll/registration numbers strictly withheld.
- **Partially Verified (`PARTIALLY VERIFIED`)**:
  - **BBA Cumulative SGPA (`FACT-003`)**: `8.32 / 10` is explicitly preserved as a *calculated cumulative SGPA* across six semesters rather than relabeling as an official CGPA because no consolidated MUJ transcript PDF is in the workspace.
  - **Class XII Exact Marks (`FACT-006`)**: `342 / 500 (68.4%)` matches portfolio data alongside LinkedIn First Division standing; original JAC marksheet scan has not been uploaded.
  - **Online Event Coordination Support (`FACT-011`)**: Co-curricular online university event organization support at Manipal University Jaipur across session planning, scheduling, participant communication, peer collaboration, and virtual workflows (undated; framed clearly as academic co-curricular support, never formal employment).
- **Unverified / Absent (`UNVERIFIED`)**:
  - **Formal Convocation / Degree Certificate Date (`FACT-004`)**: October 2026 coursework completion is verified; separate formal result-declaration and physical degree-award dates are not documented.
  - **External Certifications (`FACT-014`)**: None supplied (`certifications: []`); empty placeholder box removed from public UI.
  - **Hobbies & Personal Interests (`FACT-015`)**: None listed (`hobbies: []`); empty placeholder box removed from public UI.
- **Conflicting Details Resolved (`CONFLICTING`)**:
  - **NPA Banking Research Report (`FACT-008`)**: Guided by `Mr. Dhruv Kumar` (`64 pp.`, undated). Standardized primary title to *"Analysis of Non-Performing Assets and Their Impact on the Profitability of Public Sector Banks in India"* (front cover page 6 abbreviates *"An Analytical Study..."* while bonafide certificate/declaration use *"An Analysis..."*). Omitted ambiguous draft employee-survey sample size counts (`50` in prior draft text vs. `100` on PDF p.10) in public copy and retained verified ratio/recovery figures across `2011–2023` / `2015–2023` (GNPA `5.4% -> 11.2% -> 6.8%`, NNPA `6.0% -> 2.2%`, PCR `50% -> 72%`, ROE `14% -> -2% -> 8%`, Infrastructure/Power `35%`, Corporate Loans `22%`, IBC recovery `32%`, Top 10 PSBs including PNB, SBI, Bank of Baroda, Canara Bank).

---

## 4. Discrepancies Found & Remediated Across Deliverables

| Area | Issue Discovered | Remediation Applied | Files Updated |
| --- | --- | --- | --- |
| **Single Source of Truth** | Duplicated profile facts, skills, and project metrics risked drift across UI, resume, and KAIRO. | Consolidated all 12 domain sections into `verifiedProfile` and exported derived data via `profile.ts`; moved audit registry to tree-shaken `internalVerificationFactTable`. | [verifiedProfile.ts](file:///D:/Pawan/src/data/verifiedProfile.ts), [profile.ts](file:///D:/Pawan/src/data/profile.ts) |
| **Stale Timeline Tense & Terminology** | Ensure zero "currently pursuing BBA" phrasing; preserve `8.32 / 10` SGPA label; distinguish Oct 2026 coursework completion from unverified convocation date. | Updated Hero stats (`Completed Oct 2026`), About narrative, Education section, Resume summary/education, and KAIRO prompts/replies. | [HeroSection.tsx](file:///D:/Pawan/src/sections/HeroSection.tsx), [AboutSection.tsx](file:///D:/Pawan/src/sections/AboutSection.tsx), [EducationSection.tsx](file:///D:/Pawan/src/sections/EducationSection.tsx) |
| **Prohibited Public Disclaimers** | Meta `og:description` still contained `"Verified research"`, UI headings used `"Verified Performance"` / `"Verified Charts"`, Footer used `"Verified Academic Portfolio"`, and empty Certifications/Hobbies panels displayed placeholder notes. | Replaced with clean professional editorial copy; renamed `"Academic & Co-Curricular Highlights"`, `"Data Visualizations"`, `"Highlights"` nav item; omitted empty Certifications/Hobbies cards cleanly. | [index.html](file:///D:/Pawan/index.html), [ProjectsSection.tsx](file:///D:/Pawan/src/sections/ProjectsSection.tsx), [LeadershipSection.tsx](file:///D:/Pawan/src/sections/LeadershipSection.tsx), [OptionalVerifiedSections.tsx](file:///D:/Pawan/src/sections/OptionalVerifiedSections.tsx), [ContactSection.tsx](file:///D:/Pawan/src/sections/ContactSection.tsx), [Footer.tsx](file:///D:/Pawan/src/components/Footer.tsx), [Navbar.tsx](file:///D:/Pawan/src/components/Navbar.tsx) |
| **Skills Taxonomy & Overlap** | Redesigned skills into 4 corporate categories (`Business & Management`, `Digital & Office Productivity`, `Analytical & Research Skills`, `Professional Competencies`) in a clean 2x2 grid; reduced duplication across Hero/Highlights. | Refactored [SkillsSection.tsx](file:///D:/Pawan/src/sections/SkillsSection.tsx) and highlighted distinct value across cards. | [SkillsSection.tsx](file:///D:/Pawan/src/sections/SkillsSection.tsx) |
| **KAIRO Intent & Regex Bugs** | `certifications` regex previously matched `"degree certificate"` / `"convocation"` questions before `Education`; `12th?` / `10th?` failed to match `"Class 12"` / `"Class 10"`; `kairoContext.ts` had TS2339 on optional `level` field. | Excluded degree/convocation phrases from Certifications override, fixed regex to `12(?:th)?` / `10(?:th)?`, fixed `'level' in i && i.level` in `kairoContext.ts`, updated notices, and rebuilt `api/kairo.mjs`. | [kairoContext.ts](file:///D:/Pawan/src/data/kairoContext.ts), [kairoHandler.ts](file:///D:/Pawan/src/server/kairoHandler.ts), [kairo.mjs](file:///D:/Pawan/api/kairo.mjs) |
| **Resume Generator** | Synced dynamic `resumeHeadline` and `resumeSummary` from `verifiedProfile.ts`, retaining 1-page justified A4 format and 4 embedded clickable links (`tel:`, `mailto:`, LinkedIn, Live Portfolio). | Updated exporter/generator and regenerated both files. | [export-profile-json.mjs](file:///D:/Pawan/scripts/export-profile-json.mjs), [generate_resume.py](file:///D:/Pawan/scripts/generate_resume.py), [Pawan_Kumar_Verma_Resume.pdf](file:///D:/Pawan/public/documents/Pawan_Kumar_Verma_Resume.pdf), [Pawan_Kumar_Verma_Resume.docx](file:///D:/Pawan/public/documents/Pawan_Kumar_Verma_Resume.docx) |

---

## 5. Verification Results Executed After Final Edits

1. **TypeScript, API Bundle & Production Vite Build**:
   - `npx tsc --noEmit`: exited `0` (clean).
   - `npm run build` (`build:api && tsc -b && vite build`): exited `0`, built `api/kairo.mjs` and `dist/index.html` + assets cleanly.
2. **Resume PDF & DOCX Inspection (`validate_assets.py`)**:
   - **PDF (`Pawan_Kumar_Verma_Resume.pdf`)**: `1` page verified (`pypdf`), visual inspection of `resume_audit_p1.png` confirmed balanced single-page justified layout and icons, all 4 `/URI` annotations verified (`tel:+916205739092`, `mailto:pawanverma.me@gmail.com`, `https://www.linkedin.com/in/pawanvermame/`, `https://pawan-portfolio-liart.vercel.app/`).
   - **DOCX (`Pawan_Kumar_Verma_Resume.docx`)**: all 4 `<w:hyperlink>` targets verified matching the PDF links.
   - Zero prohibited words/disclaimers detected in PDF text, DOCX text, `index.html`, or `.tsx` UI strings.
3. **KAIRO Automated Regression Suite (`kairo_verify.mjs`)**: **PASS (`ALL_KAIRO_TESTS_PASS`)**
   - HTTP/validation guards (`405` on `GET`, `400` on malformed JSON / blank input).
   - Casual small-talk routing (`23` casual inputs + `3` mixed portfolio overrides, `0` Gemini SDK calls).
   - **19 Section 7 factual queries** verified (Oct 2026 BBA completion, convocation/award distinction, `8.32 / 10` SGPA vs CGPA, Class XII/X subjects/boards/months/scores, NPA research, OnePlus DBB1206 study, academic vs employment distinction, event coordination, Intermediate MS Excel, business coursework concepts, career roles, empty certs/hobbies honesty, languages, live portfolio + GitHub + contact).
   - Follow-up continuation (`"more findings please"`), `Unknown` clarification, `PrivateIdGuard` roll/registration refusal, 429 daily fast-skip & `Retry-After`, 503 overload fallback, hung stream `abortSignal` timeout cleanup, real Node HTTP test against bundled `api/kairo.mjs`, and 2 live local Gemini SSE calls (`1541ms` and `1509ms`, `0` notices).
4. **Headless Edge Browser QA (`browser_audit_qa.py` & `browser_kairo_e2e.py` on `http://localhost:4173/`)**:
   - Zero horizontal overflow across `1920x1080`, `1440x900`, `768x1024`, `390x844`, and `360x800`; zero broken images; zero console/page/HTTP errors; PDF downloads HTTP `200`; zero prohibited phrases in rendered `document.body.innerText`; live KAIRO chat desktop + mobile flow passed (`HTTP 200 text/event-stream`).

---

## 6. Remaining Gaps / Facts Awaiting Official Source Documents

1. **Formal MUJ Consolidated Marksheet / Degree Convocation Certificate**: Would allow confirming final official CGPA equivalence and exact convocation/certificate issuance dates if desired later.
2. **Original JAC Class XII Marksheet & CBSE Class X Certificate Scans**: Useful archival corroboration for exact subject-wise marks (`342 / 500 · 68.4%` Class XII, `62.8%` Class X).
3. **Event Date / Title & External Certifications / Hobbies**: Currently omitted/kept general because no dated event flyer, certificate PDFs, or hobby entries have been provided.
