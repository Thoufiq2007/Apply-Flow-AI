# Architecture

```
React (Vite) --Axios--> Nginx --/api--> Spring Boot REST controllers
                                          |-- Service layer (business logic)
                                          |-- Repositories (Spring Data JPA) --> MySQL 8
                                          '-- ai/ (Spring AI + Gemini, from stage 3)
```

## Backend layers (`com.applyflow`)
`controller` (HTTP only) -> `service` (business logic, transactions) -> `repository` (JPA). DTOs in `dto`, mapping in `mapper`, security filter and JWT in `security`, cross-cutting config in `config`, errors in `exception`. `ai`, `scheduler`, `validation` are reserved for later stages.

## Authentication
- Access token: short-lived JWT (default 30 min), sent as `Authorization: Bearer`.
- Refresh token: random opaque value; only its SHA-256 hash is stored. Single-use (rotated on each refresh) and revoked on logout and password reset.
- Passwords: BCrypt. Password-reset tokens are random, hashed at rest, expire in 30 minutes and are single-use.
- Forgot-password returns the same response whether or not the email exists.

## Frontend
`context/AuthContext` holds the session; `services/api.js` attaches tokens and refreshes once on 401; `components/ProtectedRoute` guards routes and roles.

## Known trade-offs
Tokens are kept in `localStorage` for simplicity; an XSS bug would expose them. A hardened deployment could move the refresh token to an HttpOnly cookie.
