# API (Stage 1)

Interactive docs: `/swagger-ui.html` (backend) or `/swagger-ui/index.html` (via Nginx).

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | public | Create account (`role`: STUDENT or RECRUITER). Returns tokens. 409 if email exists. |
| POST | /api/auth/login | public | Returns `accessToken`, `refreshToken`, `user`. 401 on bad credentials. |
| POST | /api/auth/refresh | public | Exchange a refresh token for a new pair (old one is revoked). |
| POST | /api/auth/logout | public | Revoke a refresh token. |
| POST | /api/auth/forgot-password | public | Send reset link (generic response). |
| POST | /api/auth/reset-password | public | `{token, newPassword}`; revokes all sessions. |
| GET | /api/users/me | bearer | Current user. |
| GET | /actuator/health | public | Health check. |
| * | /api/admin/** | ADMIN | Reserved for stage 5. |

Errors use one shape: `{timestamp, status, error, message, path, fieldErrors}`.
