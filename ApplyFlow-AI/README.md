# ApplyFlow AI

**Your intelligent career and job application assistant.**

> **Status: Stage 1 of 6 (foundation).** Authentication, roles, database schema, Docker setup and the React app shell are implemented. Jobs, tracker, AI features, automation and admin tools are **not built yet** and are labelled as such in the UI. See [Roadmap](#roadmap).

## Problem
Job searches are scattered across tabs, spreadsheets and inboxes. ApplyFlow AI puts applications, resumes, interview prep and reminders in one place. You always choose where to apply; the app never submits applications for you and never scrapes sites.

## What works in Stage 1
- Registration, login, logout, JWT access tokens, rotating refresh tokens
- Forgot / reset password (email via SMTP, or the link is printed in the backend log when SMTP is not configured)
- BCrypt password hashing; roles: `ROLE_STUDENT`, `ROLE_RECRUITER`, `ROLE_ADMIN`
- Protected React routes, role-aware routing, automatic token refresh
- Full MySQL schema for all 20 required tables (+ `refresh_tokens`, `password_reset_tokens`) and seed data
- Swagger UI at `/swagger-ui.html`, global error handling, CORS, validation
- Docker Compose (MySQL + Spring Boot + Nginx/React)
- Tests: JUnit 5 + Mockito + Spring Boot Test (backend); Vitest + React Testing Library (frontend)

**Not yet implemented:** email-verification flow (the `email_verified` flag exists), jobs, tracker, resume upload/analysis, Gemini/Spring AI integration, scheduler, notifications, admin pages, resume builder, PDF export.

## Tech stack
React 18 (JavaScript), Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide · Java 21, Spring Boot 3.3, Spring Security, Spring Data JPA, JJWT, springdoc-openapi · MySQL 8 · Docker, Nginx.

## Run with Docker
```bash
cp .env.example .env        # then set JWT_SECRET (>= 32 chars) and passwords
docker compose up --build
```
Open http://localhost:3000. API docs: http://localhost:3000/swagger-ui/index.html

## Run without Docker
Requirements: JDK 21, Maven 3.9+, Node 20+, MySQL 8.

1. **Database**
   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/seed.sql
   mysql -u root -p -e "CREATE USER IF NOT EXISTS 'applyflow'@'%' IDENTIFIED BY 'applyflow'; GRANT ALL ON applyflow.* TO 'applyflow'@'%';"
   ```
2. **Backend**
   ```bash
   cd backend
   export JWT_SECRET="$(openssl rand -base64 48)"
   mvn spring-boot:run          # http://localhost:8080
   ```
3. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev                  # http://localhost:5173 (proxies /api to :8080)
   ```

## Demo accounts (created when `SEED_DEMO_USERS=true`)
| Role | Email | Password |
|---|---|---|
| Admin | admin@applyflow.ai | Admin@1234 |
| Job seeker | student@applyflow.ai | Student@1234 |
| Recruiter | recruiter@applyflow.ai | Recruiter@1234 |

Disable demo accounts in any shared or production deployment.

## Environment variables
See `.env.example`. Required: `JWT_SECRET`. Backend also reads `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `CORS_ALLOWED_ORIGINS`, `FRONTEND_URL`, `MAIL_*`, `SEED_DEMO_USERS`.

## Tests
```bash
cd backend && mvn test        # uses in-memory H2 (no MySQL needed)
cd frontend && npm test
```
> These tests were written but **not executed** in the environment that produced this ZIP (no network access for dependency download). Run them locally and report any failure.

## Roadmap
1. Foundation (this stage)
2. Jobs, bookmarks, application tracker (Kanban/table/calendar), dashboard charts
3. Resume upload/parsing, Gemini via Spring AI, analyzer, job matcher, cover letters
4. Interview preparation, resume builder with PDF export
5. Scheduler automation, notifications, admin dashboard
6. Expanded tests and documentation

More detail: `documentation/ARCHITECTURE.md`, `API_DOCUMENTATION.md`, `DATABASE_SCHEMA.md`, `CONTRIBUTING.md`.
