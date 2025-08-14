// src/components/TaskForm.tsx
// Controlled form component for creating/updating a Task.

import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, MenuItem } from '@mui/material';
import { Task, TaskCreate } from '../types';

interface Props {
  open: boolean;
  initial?: Partial<Task>;
  onClose: () => void;
  onSubmit: (data: TaskCreate) => void;
}

export default function TaskForm({ open, initial, onClose, onSubmit }: Props) {
  const [title, setTitle] = React.useState(initial?.title ?? '');
  const [description, setDescription] = React.useState(initial?.description ?? '');
  const [status, setStatus] = React.useState<'todo' | 'in-progress' | 'done'>(
    (initial?.status as any) ?? 'todo'
  );
  const [priority, setPriority] = React.useState<'low' | 'medium' | 'high'>(
    (initial?.priority as any) ?? 'medium'
  );

  React.useEffect(() => {
    setTitle(initial?.title ?? '');
    setDescription(initial?.description ?? '');
    setStatus((initial?.status as any) ?? 'todo');
    setPriority((initial?.priority as any) ?? 'medium');
  }, [initial]);

  const handleSubmit = () => {
    onSubmit({ title, description, status, priority });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initial?.id ? 'Edit Task' : 'Create Task'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            rows={3}
            fullWidth
          />
          <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value as any)}>
            <MenuItem value="todo">To do</MenuItem>
            <MenuItem value="in-progress">In progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </TextField>
          <TextField select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value as any)}>
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
}
