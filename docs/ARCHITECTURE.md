# System Architecture

## 1. High-Level Architecture

**CampusTransit** follows a simple client-server architecture using **React.js + Vite** on the frontend and **Supabase** on the backend:

```text
[ Student / Driver / Admin Browser ]
                  |
                  v
   [ React.js + Vite + Tailwind CSS ]
     (Responsive UI + React Router)
                  |
                  v
         [ Supabase (Free Tier) ]
   - Supabase Auth (Role-Based Access)
   - PostgreSQL + Row Level Security (RLS)
   - Supabase Realtime (Trip & GPS updates)
```

## 2. Finalized Technology Stack

| Layer | Technology | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend** | React.js + Vite + JavaScript | **Approved** | Beginner-friendly, fast dev server |
| **Styling** | Tailwind CSS | **Approved** | Utility-first, responsive design |
| **Navigation** | React Router | **Approved** | Client-side role-based routing |
| **Backend & DB** | Supabase (PostgreSQL) | **Approved** | Free tier, built-in REST/Realtime |
| **Authentication** | Supabase Auth | **Approved** | Email/password auth |
| **Security** | RBAC + Row Level Security (RLS) | **Approved** | Enforced at database level |
| **Real-time Updates** | Supabase Realtime | **Approved** | For trip status & Phase 2 GPS |
| **Maps (Phase 2)** | Leaflet.js + OpenStreetMap | **Approved** | Free, open-source mapping |
| **GPS (Phase 2)** | Browser Geolocation API | **Approved** | Built-in browser API |
| **Mobile Support** | PWA | **Planned** | Implemented after core web app |
| **Version Control** | Git & GitHub | **Approved** | Standard collaboration |
| **Hosting** | Vercel | **Proposed** | Free-tier frontend hosting |
| **Gujarati Voice / Spelling / Translation** | *Pending Feasibility Testing* | **Pending** | Must be tested before committing |
