// src/api.ts
// Service layer that encapsulates calls to FastAPI (CRUD) and JSON Server (stats).

import axios from 'axios';
import { Task, TaskCreate, TaskUpdate, StatItem } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const JSON_URL = import.meta.env.VITE_JSON_SERVER_URL || 'http://localhost:4000';

// ---- FastAPI CRUD ----
export async function getTasks(): Promise<Task[]> {
  const res = await axios.get(`${API_URL}/tasks`);
  return res.data;
}

export async function createTask(payload: TaskCreate): Promise<Task> {
  const res = await axios.post(`${API_URL}/tasks`, payload);
  return res.data;
}

export async function updateTask(id: number, payload: TaskUpdate): Promise<Task> {
  const res = await axios.put(`${API_URL}/tasks/${id}`, payload);
  return res.data;
}

export async function deleteTask(id: number): Promise<void> {
  await axios.delete(`${API_URL}/tasks/${id}`);
}

// ---- JSON Server (read-only stats) ----
export async function getStats(): Promise<StatItem[]> {
  const res = await axios.get(`${JSON_URL}/stats`);
  return res.data;
}
