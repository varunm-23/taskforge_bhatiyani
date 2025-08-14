# database.py
from sqlmodel import SQLModel, create_engine

# SQLite database file 'tasks.db' in the backend directory
DATABASE_URL = "sqlite:///./tasks.db"

# `check_same_thread=False` allows SQLite to be used with FastAPI (multi-threaded)
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

def init_db() -> None:
    """Create database tables if they don't exist."""
    SQLModel.metadata.create_all(engine)
