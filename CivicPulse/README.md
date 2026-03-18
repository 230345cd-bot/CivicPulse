# CivicPulse – Smart City Grievance & Feedback Portal

## Getting Started

### Prerequisites
- Node.js >= 16
- npm >= 8

### Installation & Run
```bash
npm install
npm start
```
App runs at http://localhost:3000

## Demo Login Credentials

| Role        | Email               | Password |
|-------------|---------------------|----------|
| Citizen     | citizen@demo.com    | pass     |
| Admin       | admin@demo.com      | pass     |
| Dept Officer| officer@demo.com    | pass     |

## Features

### Citizen
- Submit grievances with category, zone, priority, location
- Track complaint status in real time
- Rate resolved issues (1–5 stars) and leave feedback
- View personal analytics and reports

### Admin
- City-wide dashboard with KPI stats
- Assign complaints to department officers
- Analytics: category/zone charts, red zone alerts
- SLA monitoring and compliance tracking
- User management

### Officer
- View assigned tasks
- Update status (In Progress → Resolved) with notes
- Resolution history with citizen ratings

## Backend Integration (Spring Boot)
Connect REST APIs:
- POST   /api/auth/login
- GET    /api/grievances
- POST   /api/grievances
- PUT    /api/grievances/{id}/assign
- PUT    /api/grievances/{id}/status
- POST   /api/feedback

## Tech Stack
- Frontend: React 18
- Fonts: Syne + DM Sans (Google Fonts)
- Charts: Custom SVG (no external chart lib needed)
- Backend: Spring Boot + Spring Security + JWT
- Database: MySQL + JPA/Hibernate
