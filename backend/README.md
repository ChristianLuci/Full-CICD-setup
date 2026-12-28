# Backend: Todo List API (Python/FastAPI)

Backend con **arquitectura en capas** para propósitos de demostración en flujos de DevSecOps.

## Arquitectura
```
routers/   → Controladores (endpoints FastAPI, validación de entrada)
services/  → Lógica de negocio (autenticación, registro, reset de contraseña, tareas)
crud/      → Repositorios (acceso directo a SQLAlchemy/SQLite)
models/    → Modelos de base de datos
schemas/   → Esquemas Pydantic (entrada/salida)
```

## Tecnologías
- **FastAPI**: Framework web.
- **SQLAlchemy 2.0**: ORM.
- **SQLite**: Base de datos en archivo (`todo.db`).
- **bcrypt (via passlib)**: Hash de contraseñas con **salt automático**.
- **JWT (python-jose)**: Tokens de acceso.

## Endpoints
| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/auth/login` | Obtener JWT | No |
| POST | `/auth/register` | Crear cuenta | No |
| POST | `/auth/password-reset` | Resetear contraseña | No |
| GET | `/auth/me` | Usuario actual | Sí |
| GET | `/tasks` | Listar tareas | Sí |
| POST | `/tasks` | Crear tarea | Sí |
| DELETE | `/tasks/{id}` | Eliminar tarea | Sí |

## Documentación OpenAPI
Una vez ejecutado:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Instalación y ejecución
```bash
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

## Seguridad de contraseñas
Las contraseñas se hashean con **bcrypt**, que genera un **salto (salt)** único por contraseña y lo almacena junto al hash. No se guardan contraseñas en texto plano.

## Cuenta de prueba (seed automático)
Si no existe, al hacer login con `admin` / `password123` se crea automáticamente el usuario administrador para pruebas.
