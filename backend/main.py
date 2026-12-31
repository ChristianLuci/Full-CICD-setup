from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import models
from database import engine
from routers import auth, tasks

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Todo List API",
    description="Task management API with a layered architecture (repository → service → router)",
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

@app.get("/")
def root():
    return {"message": "Todo List API v2.0 - See /docs for OpenAPI"}
