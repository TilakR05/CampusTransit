# UI Guidelines

## 1. Design Principles

- **Minimal & Clean:** Avoid clutter, excessive animations, gradients, and decorative elements.
- **College-Style Aesthetic:** Clean, academic look suitable for **P P Savani University** (clear typography, simple university-inspired color palette, high-contrast text).
- **Mobile-First & Responsive:** Built with Tailwind CSS to work smoothly on both smartphones and desktop screens.
- **Beginner-Friendly:** Simple React components with clear props and readable JSX.

## 2. Key Screens

### 2.1 Login Page
- **CampusTransit** & **P P Savani University** title/branding.
- Email and Password fields.
- Clean, centered card layout with clear error messages.

### 2.2 Minimal Dashboard (Role-Based)
- **Admin Dashboard:** Quick stats (total buses, pending requests, open complaints) + navigation to Buses, Routes/Stops/Schedules, Requests, Complaints, and Announcements.
- **Student Dashboard:** Assigned bus, route, stop, schedule, transport request status, live trip status, language preference selector, complaints/feedback, and announcements.
- **Driver Dashboard:** Assigned bus, route, stops, schedule, one-tap trip status updater, and announcements.

### 2.3 Multilingual Announcement Composer (Admin)
- Gujarati voice input button + editable text box.
- Spelling & grammar correction + translation into English and Hindi.
- **Preview** panel for Gujarati, English, and Hindi before publishing.

## 3. PWA Support (Phase 2)

- Mobile PWA functionality (manifest + service worker) will be implemented after the core responsive website is functional.
