// src/App.tsx
// Root app with MUI layout and routing

import * as React from 'react';
import { AppBar, Box, Container, CssBaseline, Toolbar, Typography, Button, Stack } from '@mui/material';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';

function NavLink({ to, label }: {to: string; label: string}) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Button component={Link} to={to} variant={active ? 'contained' : 'text'}>
      {label}
    </Button>
  );
}

export default function App() {
  // Top-level layout with a simple AppBar and centered content
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            TaskForge
          </Typography>
          <Stack direction="row" spacing={1}>
            <NavLink to="/" label="Dashboard" />
            <NavLink to="/tasks" label="Tasks" />
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ flex: 1, py: 3 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
        </Routes>
      </Container>

      <Box component="footer" sx={{ textAlign: 'center', py: 2, color: 'text.secondary' }}>
        <Typography variant="body2">© {new Date().getFullYear()} TaskForge</Typography>
      </Box>
    </Box>
  );
}
