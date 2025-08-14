// src/components/NavBar.tsx
// (Unused; kept for extension) Example of a dedicated NavBar component with comments showing intent.

import * as React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';

export default function NavBar() {
  // This is a reusable top navigation bar.
  // For brevity, the main App.tsx includes its own AppBar, so this component is optional.
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          TaskForge
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
