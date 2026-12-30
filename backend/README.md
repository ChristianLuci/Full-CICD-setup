# Backend: Todo List API (Python/FastAPI)

Backend with a **layered architecture**, built as a target for DevSecOps pipelines.

## Architecture
```
routers/    → Endpoints (FastAPI, input validation)
services/   → Business logic (authentication, sign-up, password reset, tasks)
crud/       → Repositories (SQLAlchemy/SQLite access)
models.py   → Database models
schemas.py  → Pydantic schemas (input/output)
```

## Tech stack
- **FastAPI**: web framework.
- **SQLAlchemy 2.0**: ORM.
- **SQLite**: file database (`todo.db`, created on first start).
- **bcrypt (via passlib)**: password hashing with a per-password salt. `bcrypt` is pinned to 4.x because passlib 1.7.4 fails with bcrypt 5.
- **JWT (python-jose)**: access tokens (HS256, 30 minutes).

## Endpoints
All request bodies are JSON.

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | `/auth/login` | Get a JWT (`{"username", "password"}`) | No |
| POST | `/auth/register` | Create an account (`{"username", "password"}`) | No |
| POST | `/auth/password-reset` | Reset a password (`{"username", "new_password"}`) | No |
| GET | `/auth/me` | Current user | Yes |
| GET | `/tasks` | List tasks (`skip`, `limit`) | Yes |
| POST | `/tasks` | Create a task | Yes |
| DELETE | `/tasks/{task_id}` | Delete a task | Yes |

Protected endpoints expect `Authorization: Bearer <token>`. In Swagger UI, use **Authorize** and paste the `access_token` returned by `/auth/login`.

## OpenAPI docs
Once running:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Install and run
```bash
python -m venv venv
venv\Scripts\activate          # Windows (Linux/macOS: source venv/bin/activate)
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

To run it in Docker together with the frontend, see [Run with Docker](../README.md#run-with-docker). The API is then available directly on `http://localhost:8000` (Swagger at `/docs`) and through the frontend under `http://localhost:8080/api`.

## Test account
There is no seeded user. Create one with `POST /auth/register` (or the Sign up page in the frontend).

## Known security weaknesses
This API is a lab target. Its authentication is **insecure**, and these issues are expected findings for the security tooling. Do not reuse this code in production.

| # | Weakness | Where | Impact |
|---|----------|-------|--------|
| 1 | **Unauthenticated password reset**: `/auth/password-reset` only needs a username and a new password. | `routers/auth.py`, `services/auth_service.py` | Anyone can take over any account. |
| 2 | **No task ownership**: tasks have no user column, so every user sees and deletes every task. | `models.py`, `crud/task.py` | Broken access control (IDOR). |
| 3 | **Hardcoded JWT secret** (`SECRET_KEY`) in source code. | `services/auth_service.py` | Anyone with the repo can forge valid tokens. |
| 4 | **Permissive CORS**: any origin allowed, with credentials. | `main.py` | Any website can call the API from a user's browser. |
| 5 | **No input validation**: empty usernames and passwords are accepted; no password policy. | `schemas.py` | Weak or empty credentials. |
| 6 | **No rate limiting or lockout** on login, sign-up or password reset. | `routers/auth.py` | Brute force and credential stuffing. |
| 7 | **User enumeration**: sign-up returns `User already exists` and reset returns `User not found`. | `services/auth_service.py` | Attackers can list valid usernames. |
| 8 | **No server-side logout or token revocation**: a token stays valid until it expires (30 min). | `services/auth_service.py` | Stolen tokens cannot be invalidated. |
| 9 | **Token stored in `localStorage`** by the frontend. | `frontend/src/app/services/api.service.ts` | Any XSS can steal the token. |

Remediation would include: a reset flow with a single-use, expiring token sent out of band; an `owner_id` on tasks filtered by the current user; the secret loaded from the environment or a secret manager; a CORS allowlist; Pydantic length and complexity constraints; rate limiting; generic auth error messages; and short-lived tokens with refresh and revocation.
