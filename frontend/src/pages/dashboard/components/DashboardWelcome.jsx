import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';

const DashboardWelcome = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100vh - 64px)', // Adjust height as needed
      }}
    >
      <Paper
        elevation={0}
        className="card-3d"
        sx={{
          padding: 4,
          textAlign: 'center',
          maxWidth: 400,
        }}
      >
        <DashboardIcon sx={{ fontSize: 60, color: 'primary.main' }} />
        <Typography variant="h5" component="h2" gutterBottom>
          Welcome to Your Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Select a project from the sidebar to view its tasks, or create a new project to get started.
        </Typography>
      </Paper>
    </Box>
  );
};

export default DashboardWelcome;
