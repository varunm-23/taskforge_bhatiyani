// src/types.ts

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
}

export type TaskCreate = Omit<Task, 'id'>;
export type TaskUpdate = Partial<TaskCreate>;

export interface StatItem {
  label: string;
  value: number;
}
