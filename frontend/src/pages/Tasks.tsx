// src/pages/Tasks.tsx
// Tasks page implements full CRUD via FastAPI. Uses MUI tables and dialogs.

import * as React from 'react';
import { Button, Card, CardContent, Grid, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { createTask, deleteTask, getTasks, updateTask } from '../api';
import { Task } from '../types';
import TaskForm from '../components/TaskForm';

export default function Tasks() {
  const [rows, setRows] = React.useState<Task[]>([]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Task | null>(null);

  const load = React.useCallback(() => {
    getTasks().then(setRows);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (data: Omit<Task, 'id'>) => {
    await createTask(data);
    setOpen(false);
    load();
  };

  const handleUpdate = async (id: number, data: Partial<Omit<Task, 'id'>>) => {
    await updateTask(id, data);
    setEditing(null);
    load();
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    load();
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h5" sx={{ mb: 1 }}>Tasks</Typography>
      </Grid>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 2 }}>
              New Task
            </Button>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Title</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map(row => (
                    <TableRow key={row.id}>
                      <TableCell>{row.title}</TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell>{row.status}</TableCell>
                      <TableCell>{row.priority}</TableCell>
                      <TableCell align="right">
                        <IconButton size="small" onClick={() => setEditing(row)}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error" onClick={() => handleDelete(row.id)}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Grid>

      {/* Create Dialog */}
      <TaskForm
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleCreate}
      />

      {/* Edit Dialog */}
      <TaskForm
        open={!!editing}
        initial={editing ?? undefined}
        onClose={() => setEditing(null)}
        onSubmit={(data) => editing && handleUpdate(editing.id, data)}
      />
    </Grid>
  );
}
