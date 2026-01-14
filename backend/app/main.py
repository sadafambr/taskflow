from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models, database
from .routers import auth, tasks, ai

# Create database tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="TaskFlow API")

# CORS middleware
# CORS middleware
# Using regex to allow any localhost or network IP for development
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex="https?://.*", 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(tasks.router)
app.include_router(ai.router)

@app.get("/")
def read_root():
    return {"message": "TaskFlow API is running"}
