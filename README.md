# ticketsEasy - Support Desk System

A retro-styled support ticketing system built with Next.js and Mongoose.

## Features

- Role-based access control (Agent and Client).
- Agent Command Center: View all tickets, manage priority, and update status.
- Client Portal: Create tickets and comment on their own cases.
- Retro UI Design: High-contrast, bold typography, and system-inspired aesthetics.
- Real-time communication logs for each ticket.

## Tech Stack

- Framework: Next.js 15
- Database: MongoDB (via Mongoose) with mock data layer available.
- Styling: Tailwind CSS
- Runtime: Node.js

## Project Structure

- /app/components: Shared UI components.
- /app/dashboard: Client-side dashboard view.
- /app/dashboardAgent: Agent-side command center.
- /app/models: Mongoose schemas for Tickets, Users, and Comments.
- /app/libs: Database connection and mock data utilities.

## Getting Started

1. Install dependencies:
   npm install

2. Run development server:
   npm run dev

3. Open http://localhost:3000 to view the application.

## Roles and Permissions

### Agents

- Access to /dashboardAgent.
- Can see all tickets in the system.
- Can change ticket priority (Low, Medium, High).
- Can update ticket status (Open, Pending Reply, Resolved, Closed).

### Clients

- Access to /dashboard.
- Can create new tickets.
- Can only see and comment on tickets they created.
- Cannot edit ticket details once submitted.
