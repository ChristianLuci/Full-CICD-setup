from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.openapi.utils import get_openapi
from fastapi.security import OAuth2PasswordBearer
import models
from database import engine
from routers import auth, tasks

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Todo List API",
    description="API para gestión de tareas con arquitectura en capas (repo → servicio → rutas)",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tasks.router)

# --- Esquema de seguridad Bearer (JWT) para Swagger ---
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema
    openapi_schema = get_openapi(
        title=app.title,
        version=app.version,
        description=app.description,
        routes=app.routes,
    )
    openapi_schema["components"]["securitySchemes"] = {
        "BearerAuth": {
            "type": "http",
            "scheme": "bearer",
            "bearerFormat": "JWT",
            "description": "Ingresa el token JWT obtenido en /auth/login",
        }
    }
    # Aplicar seguridad a todos los endpoints excepto auth públicos
    for path, methods in openapi_schema.get("paths", {}).items():
        if not path.startswith("/auth"):
            for method in methods.values():
                method.setdefault("security", [{"BearerAuth": []}])
    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi

@app.get("/")
def root():
    return {"message": "Todo List API v2.0 - Ver /docs para OpenAPI"}
