# CampusBook - Campus Resource Booking and Utilization System

An interactive, full-stack web application designed for campus resource scheduling, facility management, and utilization analytics — aligned with **UN Sustainable Development Goal 4 (Quality Education)**.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🌟 Key Features

### 1. Role-Based Access Control (RBAC) & Dedicated Login
- **Four Distinct Roles:**
  - 🎓 **Student:** Search, filter, and request study rooms, computer labs, and sports facilities.
  - 👨‍🏫 **Faculty:** Reserve seminar halls, lecture theatres, and specialized equipment.
  - 🏢 **Facility / Admin Staff:** Review queues, approve/reject requests, and manage resource inventory.
  - 📊 **Campus Administrator:** High-level utilization metrics, peak hours breakdown, and audit trails.
- **Protected Routes:** Seamless route guarding that redirects unauthorized sessions to the login portal.

### 2. Interactive Booking Engine & Conflict Detection
- Dynamic date picker and 2-hour slot matrix (9:00 AM – 9:00 PM).
- **Zero Double-Bookings:** Instant real-time conflict detection grays out and locks unavailable slots.
- **Two-Tier Approval Pipeline:** Standard spaces (classrooms/sports) are auto-approved; high-capacity venues (Auditoriums, Seminar Halls, Labs) trigger administrative approval workflows.

### 3. Auditorium & Facility Management
- Dedicated Auditorium booking support (Main Campus Auditorium with 500-seat capacity, Mini Auditorium).
- Resource catalog with filtering by category, capacity, and real-time availability status.
- Admin inventory management to dynamically add and update campus assets.

### 4. User Dashboard & Self-Service Cancellation
- Personalized tracking for **Active Bookings**, **Pending Requests**, and **Booking History**.
- 1-click cancellation that immediately releases reserved slots across the entire campus.

### 5. Campus Analytics & Zero-Bloat Data Visualizations
- Lightweight, custom SVG-based data visualizations (no heavy external chart libraries).
- Breakdown of booking statuses, top-utilized resource categories, and peak usage hours.
- Immutable event audit logging with timestamps, actors, and actions.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with modern Glassmorphism & Keyframe Animations
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management & Persistence:** React Context API + LocalStorage sync (offline-first mock database)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.17+ or newer)
- npm / yarn / pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Maxx033/Campus-Planner.git
   cd Campus-Planner
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Login Accounts

Quick-fill demo accounts are provided on the login page:

| Role | Email | Permissions |
| :--- | :--- | :--- |
| **Student** | `arjun@campus.edu` | Browse & Book Study Rooms, Labs, Sports |
| **Faculty** | `priya@campus.edu` | Reserve Seminar Halls, Auditoriums, Equipment |
| **Facility Staff** | `rajesh@campus.edu` | Approve/Reject Bookings, Inventory CRUD |
| **Campus Admin** | `anita@campus.edu` | View Analytics, Audit Logs, System Insights |

---

## 📄 License
MIT License. Created for academic and smart campus resource optimization.
