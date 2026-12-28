# Project Log (Weekly Progress)

This file tracks **weekly progress for university reporting**.  
**Rule:** Always record **Planned Work** separately from **Actual Completed Work**. Update after every milestone.

---

## Week 1 (2026-12-27)

- **Planned Work:**
  - Define project scope, constraints, user roles, and finalized tech stack.
  - Create and update project documentation (`README.md`, `AGENTS.md`, `docs/*`).
  - Initialize React + Vite (JavaScript), Tailwind CSS, React Router, folder structure, and Git.
- **Actual Completed Work:**
  - Created and updated all 10 documentation files with finalized requirements and tech stack.
  - Initialized React + Vite (JavaScript) project (`vite@^8.4.5`, `react@^19.3.1`, `react-dom@^19.3.1`).
  - Installed and configured Tailwind CSS (`tailwindcss@^4.3.5`, `@tailwindcss/vite@^4.3.5`) and React Router (`react-router-dom@^7.18.8`).
  - Created organized `src/` folder structure (`components/`, `pages/`, `services/`, `utils/`).
  - Configured `vite.config.js` with `server: { host: true }` for mobile Wi-Fi testing.
  - Initialized Git repository and verified production build (`npm run build`).
  - Built the **CampusTransit** college-style login page (`src/pages/LoginPage.jsx`) with split-screen desktop layout, responsive mobile single-column layout, local bus placeholder image (`src/assets/campus-bus-placeholder.svg`), email/password fields, show/hide password toggle, basic input validation, and "Frontend Prototype" label.
  - Updated `index.html` title to `CampusTransit | P P Savani University` and removed default Vite branding.
  - Refined mobile layout in `src/pages/LoginPage.jsx` by hiding the bus photograph placeholder on mobile (`hidden md:block`) and reducing vertical padding/spacing while keeping the desktop layout unchanged.
  - Created temporary Gujarati voice typing feasibility test page at `/voice-test` (`src/pages/VoiceTestPage.jsx`) using the browser Web Speech API (`gu-IN`), with start/stop microphone buttons, editable text area, error/listening states, and external speech service notice.
  - Verified production build (`npm run build`: 26 modules transformed, 0 errors).
  - Connected local Git repository to GitHub (`https://github.com/TilakR05/CampusTransit.git`) and pushed `main` branch (`5ac090c`).
  - Verified `.env` is ignored by Git (`.gitignore:27:.env`).
  - Created and ran `scripts/test-gemini.mjs` using `gemini-3.5-flash-lite` (free tier) and Node.js native `fetch` with `--env-file=.env`.
  - **Actual Gemini API Test Results (5 Cases):** Improved `scripts/test-gemini.mjs` to convert mixed Gujarati-English into clear Gujarati while preserving bus numbers, dates, timings, and proper/location names (`Kamrej` → `કામરેજ`/`कामरेज`). All 5 fictional transport announcements passed with accurate Gujarati, English, and Hindi outputs and no invented details (minor note: loanwords like `technical issue` may be transliterated as `ટેક્નિકલ ઇશ્યુ`).
- **Pending Manual Tests:**
  - Manual testing of `/voice-test` on desktop browser (`http://localhost:5173/voice-test`).
  - Manual testing of `/voice-test` on mobile browser (requires HTTPS for microphone access).
- **Blockers / Notes:**
  - Dashboards, authentication, database, maps, GPS, and translation features are intentionally not implemented yet.
  - Next step: Test Gujarati speech recognition, spelling correction, and translation feasibility before committing to an implementation.

---

## Week 2 (Upcoming)

- **Planned Work:**
  - Test Gujarati speech recognition (`gu-IN`), spelling/grammar correction, and EN/HI translation feasibility.
  - Set up Supabase project, database tables, and Row Level Security (RLS) policies.
- **Actual Completed Work:**
  - *Not started yet.*
