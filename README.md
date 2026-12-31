# Full-CICD-setup

Central repository to build and document the technical projects and DevSecOps labs defined in my specialization plan.

## Current content test 2

- [`backend/`](backend/README.md): Todo List API (FastAPI, SQLite, JWT).
- [`frontend/`](frontend/README.md): Todo List web app (Angular 19).

The app is a deliberately simple target for security checks. It has **known authentication weaknesses**, listed in the [backend README](backend/README.md#known-security-weaknesses). Do not deploy it outside a lab.

## Run with Docker

Two images and one `docker-compose.yml` that runs both:

| Service | Base image | URL | Role |
|---------|------------|-----|------|
| `frontend` | `nginxinc/nginx-unprivileged:1.29-alpine` | `http://localhost:8080` | Serves the Angular build and proxies `/api/*` to the backend |
| `backend` | `python:3.14-slim` | `http://localhost:8000` (Swagger at `/docs`) | FastAPI API |

```bash
docker compose up -d --build   # start
docker compose down            # stop
```

How it fits together:

- **Independent access**: each service publishes its own port, so you can use the app on `8080` and the API directly on `8000` (Swagger, curl, Postman).
- **Bridge between them**: both containers join the `app` bridge network. The browser calls `http://localhost:8080/api/...`; nginx forwards it to `http://backend:8000/...` over that network, stripping the `/api` prefix. `backend` is resolved by Docker's DNS.
- Both ports are bound to `127.0.0.1`, so they are only reachable from your own machine.
- Both containers run as non-root users (`app` and `nginx`).

Limitations:

- Traffic on the bridge is plain HTTP. It never leaves the host, but anyone with access to the host or to Docker can read it. Exposing the app beyond `localhost` would need HTTPS in nginx.
- SQLite lives inside the backend container (`/app/todo.db`): data survives `docker compose stop`/`start`, but is lost when the container is removed (`docker compose down`).
- The app's own auth weaknesses still apply; see the [backend README](backend/README.md#known-security-weaknesses).
