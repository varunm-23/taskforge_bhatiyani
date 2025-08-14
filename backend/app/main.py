# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from typing import List

from .database import engine, init_db
from .models import Task, TaskCreate, TaskRead, TaskUpdate

# Create the FastAPI app
app = FastAPI(title="TaskForge API", version="1.0.0")

# Enable CORS for local dev and typical deployments; tighten for production if needed.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    """App startup: ensure database tables exist and seed demo data."""
    init_db()
    with Session(engine) as session:
        # Seed with a couple of tasks if empty, to simplify first-run UX
        count = session.exec(select(Task)).first()
        if count is None:
            session.add(Task(title="Write README", description="Draft project README", status="done", priority="medium"))
            session.add(Task(title="Wire frontend", description="Create MUI layout with routes", status="in-progress", priority="high"))
            session.add(Task(title="Build backend CRUD", description="FastAPI + SQLModel", status="todo", priority="high"))
            session.commit()

@app.get("/health")
def health():
    """Health endpoint for uptime checks."""
    return {"status": "ok"}

@app.get("/tasks", response_model=List[TaskRead])
def list_tasks():
    """List all tasks."""
    with Session(engine) as session:
        tasks = session.exec(select(Task)).all()
        return tasks

@app.post("/tasks", response_model=TaskRead, status_code=201)
def create_task(payload: TaskCreate):
    """Create a new task."""
    with Session(engine) as session:
        task = Task.from_orm(payload)
        session.add(task)
        session.commit()
        session.refresh(task)
        return task

@app.get("/tasks/{task_id}", response_model=TaskRead)
def get_task(task_id: int):
    """Get a task by id."""
    with Session(engine) as session:
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        return task

@app.put("/tasks/{task_id}", response_model=TaskRead)
def update_task(task_id: int, payload: TaskUpdate):
    """Update a task by id."""
    with Session(engine) as session:
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        update_data = payload.dict(exclude_unset=True)
        for k, v in update_data.items():
            setattr(task, k, v)
        session.add(task)
        session.commit()
        session.refresh(task)
        return task

@app.delete("/tasks/{task_id}", status_code=204)
def delete_task(task_id: int):
    """Delete a task by id."""
    with Session(engine) as session:
        task = session.get(Task, task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        session.delete(task)
        session.commit()
        return None
