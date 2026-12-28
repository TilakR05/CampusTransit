# CampusTransit: Intelligent College Transportation Management System

**Institution:** P P Savani University  
**Project Type:** Academic Working Prototype  
**Team Size:** 3 Students  
**Duration:** 8–12 Weeks  
**Budget:** ₹0 (Free & Open-Source / Free-Tier Tools Only)

---

## Overview

**CampusTransit** is a responsive web application (with planned PWA support) designed to simplify daily campus transport operations at P P Savani University. It connects **Admins**, **Students**, and **Drivers** through a minimal, beginner-friendly interface.

## Core Features (Phase 1)

- **Authentication & Role-Based Access:** Separate access for Admin, Student, and Driver.
- **Transport Management:** Manage buses, students, drivers, routes, stops, and schedules.
- **Transport Requests & Seat Allocation:** Students can request transport; Admins can review and allocate seats.
- **Trip Management:** Drivers can update their active trip status.
- **Complaints & Feedback:** Students can submit transport complaints/feedback.
- **Multilingual Announcements:**
  - Gujarati voice typing with spelling and grammar correction.
  - Automatic translation into **English** and **Hindi**.
  - Preview announcements before publishing.
  - Student language preference.

## Phase 2 Features

- **GPS-Based Live Bus Tracking** (Browser Geolocation API + Supabase Realtime)
- **Interactive Maps** (Leaflet.js + OpenStreetMap)
- **Last Location Update Indicator**
- **Installable PWA Support** (after core responsive website is functional)

## Finalized Technology Stack

- **Frontend:** React.js + Vite + JavaScript
- **Styling:** Tailwind CSS
- **Navigation:** React Router (`react-router-dom`)
- **Backend & Database:** Supabase (PostgreSQL + Supabase Auth + RLS + Realtime)
- **Maps & GPS (Phase 2):** Leaflet.js + OpenStreetMap + Browser Geolocation API
- **Version Control:** Git & GitHub
- **Proposed Hosting:** Vercel
- **Voice / Spelling / Translation:** *Pending feasibility testing*

---

## Running the Project Manually in VS Code

1. Open the `College-Transport` folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + \``).
3. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the `Local` URL shown in the terminal (usually `http://localhost:5173`).

### Testing on a Mobile Phone (Same Wi-Fi)

`vite.config.js` is configured with `server: { host: true }`. When you run `npm run dev`, Vite prints a **Network** URL (for example, `http://192.168.x.x:5173`). Open that URL in your mobile browser while connected to the same Wi-Fi network.

---

## Documentation Index

- [AGENTS.md](AGENTS.md) — Guidelines for any AI coding assistant or developer working on this repo.
- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — Functional and non-functional requirements.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — System architecture and finalized tech stack.
- [docs/DATABASE.md](docs/DATABASE.md) — Proposed database schema.
- [docs/UI_GUIDELINES.md](docs/UI_GUIDELINES.md) — Design principles, login page, and minimal dashboard guidelines.
- [docs/ROADMAP.md](docs/ROADMAP.md) — 8–12 week milestone plan.
- [docs/PROJECT_LOG.md](docs/PROJECT_LOG.md) — Weekly progress log for university reporting (Planned vs. Actual).
- [docs/DECISIONS.md](docs/DECISIONS.md) — Architecture and technology decision log.
- [docs/HANDOVER.md](docs/HANDOVER.md) — Project handover and setup notes.
