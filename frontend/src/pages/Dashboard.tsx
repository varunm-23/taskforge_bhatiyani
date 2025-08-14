// src/pages/Dashboard.tsx
// Dashboard visualizes read-only stats from JSON Server using Chart.js

import * as React from 'react';
import { Card, CardContent, Grid, Typography } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import { getStats } from '../api';
import type { StatItem } from '../types';

Chart.register(...registerables);

export default function Dashboard() {
  const [stats, setStats] = React.useState<StatItem[]>([]);

  React.useEffect(() => {
    getStats().then(setStats).catch(console.error);
  }, []);

  const data = {
    labels: stats.map(s => s.label),
    datasets: [
      {
        label: 'Tasks by Status',
        data: stats.map(s => s.value),
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false as const
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Typography variant="h5" sx={{ mb: 1 }}>Dashboard</Typography>
      </Grid>
      <Grid item xs={12} md={8}>
        <Card sx={{ height: 360 }}>
          <CardContent sx={{ height: '100%' }}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>Task Status Overview</Typography>
            <div style={{ position: 'relative', height: '85%' }}>
              <Bar data={data} options={options} />
            </div>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={4}>
        <Card sx={{ height: 360 }}>
          <CardContent>
            <Typography variant="subtitle1">Summary</Typography>
            {stats.length === 0 ? (
              <Typography variant="body2" color="text.secondary">Loading stats…</Typography>
            ) : (
              stats.map(s => (
                <Typography key={s.label}>{s.label}: <strong>{s.value}</strong></Typography>
              ))
            )}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
