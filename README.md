# Divine Banquet | Prasad Food Divine 🏆

A luxury Banquet Management System designed with a **Wedding Elegance** aesthetic. This platform provides full-lifecycle management for event organizers, from initial lead capture to final billing and client self-service.

## ✨ Features

- **Owner Analytics Dashboard**: High-level financial insights with luxury 'Gold Glow' metrics and Recharts visualization.
- **Kanban Lead Management**: Drag-and-drop lead tracking from inquiry to conversion using `@hello-pangea/dnd`.
- **Conflict-Free Booking Calendar**: Interactive FullCalendar interface with smart venue conflict prevention.
- **Event Planner & Menu Builder**: Dynamic cost estimation, menu selection (Veg/Non-Veg/Jain), and vendor assignment.
- **Billing & GST Engine**: Professional invoice generator with automated 18% GST calculation and payment installment tracking.
- **Client Self-Service Portal**: A romantic, personalized dashboard for clients with a live countdown to their big day.
- **Divine Aesthetics**: Premium UI using Glassmorphism, Blush Pink/Ivory gradients, and Framer Motion animations.

## 🛠️ Tech Stack

- **Frontend**: React.js 19 (Vite)
- **Styling**: Tailwind CSS 4.0
- **Database/Auth**: Supabase (PostgreSQL)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Charting**: Recharts

## 🚀 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd bnaquet
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the project root and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Initialize Database**:
   Run the provided `supabase_schema.sql` in your Supabase SQL Editor to create the necessary tables and RLS policies.

5. **Start Development Server**:
   ```bash
   npm run dev
   ```

## 📱 Responsiveness

The system is fully responsive. Tables include horizontal overflow protection, and the Sidebar collapses/adapts for mobile views, ensuring managers can handle operations on the go.

---
*Built with ❤️ for Prasad Food Divine*
