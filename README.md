# Security Equipment Management System (SEMS)

Production-grade full stack starter for the Security Department of HPCL Visakh Refinery.

SEMS replaces manual register-based tracking with a secured digital workflow for equipment inventory, assignments, maintenance, damage reporting, audit logs, notifications, QR codes, and reports.

## Stack

- Frontend: React, Tailwind CSS, Recharts, Lucide icons
- Backend: Java 17, Spring Boot, Spring Security, JWT, JPA
- Database: MySQL
- Exports: PDF, CSV, Excel-compatible XLSX
- Security: BCrypt passwords, JWT access tokens, role-based authorization, validation, CORS, stateless sessions

## Roles

- Admin: full system access, user management, reporting, maintenance approvals
- Security Officer: assigned equipment, inventory view, damage reports, maintenance requests, returns
- Store Manager: stock management, inventory tracking, maintenance records

## Default Demo Accounts

When the backend starts with an empty database, it seeds these users:

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@hpcl-sems.local | ******** |
| Security Officer | officer@hpcl-sems.local | ******* |
| Store Manager | store@hpcl-sems.local | ******* |

Change these passwords before production use.

## Folder Structure

```text
backend/                 Spring Boot REST API
frontend/                React/Tailwind dashboard
database/                MySQL schema and sample data
docs/                    Installation and API documentation
outputs/                 Packaged user-facing deliverables
```

## Key Modules

- Dashboard analytics and charts
- Equipment management with image upload and QR code generation
- Assignment and return tracking
- Maintenance request lifecycle
- Damage reporting with severity and resolution notes
- Inventory alerts for low and out-of-stock categories
- Notifications and activity feed
- Reports with PDF, CSV, and XLSX export
- User, profile, settings, and audit log pages

## Quick Start

See [docs/INSTALLATION.md](docs/INSTALLATION.md) for full setup steps.

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p hpcl_sems < database/sample-data.sql

cd backend
./mvnw spring-boot:run

cd ../frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.
Backend runs at `http://localhost:8080/api`.

## API Reference

See [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

## Production Notes

- Set `JWT_SECRET` to a long random value in production.
- Store uploads outside the application directory and back them up.
- Put the backend behind HTTPS.
- Restrict CORS origins to the approved SEMS frontend URL.
- Use database migrations in controlled environments.
- Rotate seeded credentials immediately after deployment.
