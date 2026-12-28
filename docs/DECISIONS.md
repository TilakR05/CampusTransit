# Decisions Log

This file records key technical and design decisions. Previous decision history is preserved. Do not change finalized decisions without team approval.

---

| ID | Date | Decision | Status | Notes / Reason |
| :--- | :--- | :--- | :--- | :--- |
| **DEC-01** | 2026-12-27 | Keep budget at ₹0 using free/open-source tools | **Approved** | Academic project constraint |
| **DEC-02** | 2026-12-27 | Support 3 roles: Admin, Student, Driver | **Approved** | Core requirement |
| **DEC-03** | 2026-12-27 | Frontend stack: React.js + Vite + JavaScript | **Approved** | Finalized by team (previously Proposed) |
| **DEC-04** | 2026-12-27 | Styling & Routing: Tailwind CSS + React Router | **Approved** | Finalized by team |
| **DEC-05** | 2026-12-27 | Backend, DB & Auth: Supabase (PostgreSQL + Supabase Auth + RLS + Realtime) | **Approved** | Finalized by team (previously Proposed) |
| **DEC-06** | 2026-12-27 | Phase 2 Maps & GPS: Leaflet.js + OpenStreetMap + Browser Geolocation API | **Approved** | Free, open-source, Phase 2 |
| **DEC-07** | 2026-12-27 | Mobile PWA support deferred until core responsive web app is functional | **Approved** | Keeps Phase 1 focused |
| **DEC-08** | 2026-12-27 | Hosting: Vercel | **Proposed** | Free-tier frontend hosting |
| **DEC-09** | 2026-12-27 | Gujarati voice typing, spelling/grammar correction & EN/HI translation approach | **Tested (Feasible)** | Web Speech API (`gu-IN`) prototype created at `/voice-test`; Gemini API (`gemini-3.5-flash-lite` free tier) passed spelling/grammar correction and EN/HI translation feasibility test via `scripts/test-gemini.mjs`. Must run server-side/Edge Function so `GEMINI_API_KEY` is never exposed to the React frontend. |
