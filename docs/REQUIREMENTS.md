# Requirements

## 1. Project Overview

**CampusTransit: Intelligent College Transportation Management System** is a responsive web application (with planned PWA support) for managing college bus transportation at **P P Savani University**.

## 2. User Roles

1. **Admin:** Manages buses, students, drivers, routes, stops, schedules, seat allocations, complaints/feedback, and publishes announcements.
2. **Student:** Views assigned bus/route/stop/schedule, submits transport requests, views trip status, submits complaints/feedback, sets language preference, and reads announcements.
3. **Driver:** Views assigned route/stops/schedule, manages trip status, and reads announcements.

## 3. Core Features (Phase 1)

### 3.1 Authentication & Role-Based Access
- College-style login page using Supabase Auth.
- Role-based access control (Admin, Student, Driver) with Row Level Security (RLS).
- Users only see features and data relevant to their role.

### 3.2 Transport Management (Admin)
- **Buses:** Add, edit, view, and remove buses (bus number, capacity).
- **Routes, Stops & Schedules:** Manage routes, stops, and bus schedules.
- **Students & Drivers:** Manage student and driver profiles and assignments.

### 3.3 Transport Requests & Seat Allocation
- Students can submit a transport request (selecting preferred route/stop).
- Admins can approve or reject requests and allocate a seat/bus to the student.
- Students can view their request status and allocated seat/bus.

### 3.4 Trip Management
- Drivers can update their current trip status (e.g., `Not Started`, `In Transit`, `Completed`, `Delayed`).
- Admins and assigned Students can view the latest trip status.

### 3.5 Complaints & Feedback
- Students can submit transport-related complaints or feedback.
- Admins can view and update the status of complaints/feedback.

### 3.6 Multilingual Announcements
- Admins can create transport announcements using **Gujarati voice typing**.
- **Spelling and grammar correction** for the Gujarati input.
- **Automatic translation** of the announcement into **English** and **Hindi**.
- **Announcement preview** in all three languages before publishing.
- **Student language preference** so students can view announcements in their preferred language.

> **Feasibility Note:** Voice recognition, spelling correction, and translation technologies are pending feasibility testing before committing to an implementation.

## 4. Phase 2 Features

- **GPS-Based Live Bus Tracking:** Real-time location updates using Browser Geolocation API and Supabase Realtime.
- **Interactive Maps:** Display bus locations and routes using Leaflet.js + OpenStreetMap.
- **Last Location Update Indicator:** Show when the bus location was last updated.
- **Mobile PWA Support:** Installable PWA functionality will be implemented after the core responsive website is functional.

## 5. Non-Functional Requirements

- **Budget:** ₹0 (free tools and free-tier services only).
- **Usability:** Simple, beginner-friendly UI; minimal dashboard; avoid excessive animations/gradients.
- **Responsiveness:** Works smoothly on mobile phones and desktop browsers.
- **Compatibility:** Runs in both Google Antigravity and VS Code via standard manual terminal commands.
- **Maintainability:** Clean, simple code understandable by a 3-student team.
