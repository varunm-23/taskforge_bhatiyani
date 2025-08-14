# models.py
from typing import Optional
from sqlmodel import SQLModel, Field

class TaskBase(SQLModel):
    """Shared fields across Task schemas."""
    title: str = Field(index=True, min_length=1)
    description: Optional[str] = None
    status: str = Field(default="todo")  # todo | in-progress | done
    priority: str = Field(default="medium")  # low | medium | high

class Task(TaskBase, table=True):
    """DB model for tasks table."""
    id: Optional[int] = Field(default=None, primary_key=True)

class TaskCreate(TaskBase):
    """Payload schema for creating a task."""
    pass

class TaskRead(TaskBase):
    """Response schema for reading a task."""
    id: int

class TaskUpdate(SQLModel):
    """Payload schema for partial updates."""
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
