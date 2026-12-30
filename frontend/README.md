# Frontend: Todo List (Angular)

Simple Angular 19 app that talks to the task API. Built to demonstrate dependency scanning (SCA) and client-side security checks.

## Requirements
- Node.js 18.19+, 20.11+ or 22 LTS (Angular CLI 19 warns on newer, unsupported versions such as Node 26)
- The [backend](../backend/README.md) running on `http://localhost:8000`

The app calls the API at the relative path `/api`. With `npm start`, `proxy.conf.json` forwards `/api` to `http://localhost:8000`. In Docker, nginx forwards it to the backend container (see [Run with Docker](../README.md#run-with-docker)).

## Install
```bash
npm install
```

## Run
```bash
npm start
```
The app is served at `http://localhost:4200`.

## Build
```bash
npm run build
```
Output goes to `dist/todo-frontend`.

## Features
- Sign up, sign in (JWT) and password reset.
- Task list: list, add and delete.
- The JWT is kept in `localStorage` and sent as `Authorization: Bearer <token>` by `ApiService` (no HTTP interceptor).

## Limitations
- No unit tests or lint setup yet: `npm test` and `npm run lint` are not configured.
- See [Known security weaknesses](../backend/README.md#known-security-weaknesses) for the auth issues shared with the backend.
