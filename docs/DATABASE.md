# Database Design

> **Backend:** Supabase (PostgreSQL) with Row Level Security (RLS).  
> **Status:** **Proposed** schema. Exact columns and RLS policies will be finalized when implementing the database module.

## 1. Core Entities

### `users`
- `id` (UUID, Primary Key, linked to `auth.users`)
- `name` (Text)
- `email` (Text, Unique)
- `role` (Enum: `admin`, `student`, `driver`)
- `language_preference` (Enum: `en`, `hi`, `gu`, default `en`)
- `created_at` (Timestamp)

### `buses`
- `id` (UUID, Primary Key)
- `bus_number` (Text, Unique)
- `capacity` (Integer)
- `driver_id` (UUID, Foreign Key -> `users.id`, nullable)

### `routes`
- `id` (UUID, Primary Key)
- `route_name` (Text)
- `bus_id` (UUID, Foreign Key -> `buses.id`, nullable)
- `schedule_time` (Text)

### `stops`
- `id` (UUID, Primary Key)
- `route_id` (UUID, Foreign Key -> `routes.id`)
- `stop_name` (Text)
- `stop_order` (Integer)

### `transport_requests`
- `id` (UUID, Primary Key)
- `student_id` (UUID, Foreign Key -> `users.id`)
- `route_id` (UUID, Foreign Key -> `routes.id`)
- `stop_id` (UUID, Foreign Key -> `stops.id`)
- `status` (Enum: `pending`, `approved`, `rejected`)
- `allocated_bus_id` (UUID, Foreign Key -> `buses.id`, nullable)
- `created_at` (Timestamp)

### `trip_status`
- `id` (UUID, Primary Key)
- `bus_id` (UUID, Foreign Key -> `buses.id`)
- `driver_id` (UUID, Foreign Key -> `users.id`)
- `status` (Enum: `not_started`, `in_transit`, `completed`, `delayed`)
- `updated_at` (Timestamp)

### `complaints_feedback`
- `id` (UUID, Primary Key)
- `student_id` (UUID, Foreign Key -> `users.id`)
- `message` (Text)
- `status` (Enum: `open`, `resolved`)
- `created_at` (Timestamp)

### `announcements`
- `id` (UUID, Primary Key)
- `admin_id` (UUID, Foreign Key -> `users.id`)
- `text_gu` (Text — Gujarati)
- `text_en` (Text — English)
- `text_hi` (Text — Hindi)
- `is_published` (Boolean)
- `created_at` (Timestamp)

### `bus_locations` (Phase 2)
- `id` (UUID, Primary Key)
- `bus_id` (UUID, Foreign Key -> `buses.id`)
- `latitude` (Double Precision)
- `longitude` (Double Precision)
- `updated_at` (Timestamp)
