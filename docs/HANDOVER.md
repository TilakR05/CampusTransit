# Project Handover

This document helps team members, reviewers, or future developers understand the current state of **CampusTransit**.

## Current State (2026-12-27)

- **Stage:** Frontend Login Page Prototype Complete
- **Application Code:** College-style `LoginPage` (`src/pages/LoginPage.jsx`) and temporary Gujarati voice typing feasibility test page at `/voice-test` (`src/pages/VoiceTestPage.jsx`).
- **Git & GitHub:** Initialized in `College-Transport/` and pushed to `https://github.com/TilakR05/CampusTransit.git` (`main`). `.env` is verified ignored by Git.
- **Feasibility Scripts:** `scripts/test-gemini.mjs` verified `gemini-3.5-flash-lite` (free tier) for Gujarati spelling/grammar correction and EN/HI translation. Run with `node --env-file=.env scripts/test-gemini.mjs`.
- **Not Yet Implemented:** Actual authentication, Supabase integration, dashboards, transport CRUD, trip status, complaints, multilingual announcements, GPS/maps, and PWA.

## Installed Dependencies

- `react`: `^19.3.1`
- `react-dom`: `^19.3.1`
- `react-router-dom`: `^7.18.8`
- `tailwindcss`: `^4.3.5` (devDependency)
- `@tailwindcss/vite`: `^4.3.5` (devDependency)
- `vite`: `^8.4.5` (devDependency)

## Terminal Commands (VS Code)

- `npm install` — Install dependencies
- `npm run dev` — Start local & Wi-Fi network dev server
- `npm run build` — Build for production

## Pending Tasks (Next Steps)

1. Test Gujarati voice typing, spelling/grammar correction, and English/Hindi translation feasibility.
2. Create Supabase project and configure `.env` (never commit `.env`).
3. Implement Supabase Auth and college-style login page.
