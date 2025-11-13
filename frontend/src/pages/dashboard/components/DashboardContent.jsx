import React from 'react';
import { Box, Typography } from '@mui/material';
import ProjectTasks from './ProjectTasks';

const DashboardContent = ({
  currentView,
  selectedProjectId,
  handleOpenAddTaskModal,
  handleOpenEditTaskModal,
  refreshKey,
  setSnackbarOpen,
  setSnackbarMessage,
  setSnackbarSeverity,
}) => {
  return (
    <Box component="main" sx={{ flexGrow: 1, transition: 'margin-left 0.3s' }}>
      {currentView === 'projectTasks' && selectedProjectId && (
        <ProjectTasks
          projectId={selectedProjectId}
          handleOpenAddTaskModal={handleOpenAddTaskModal}
          handleOpenEditTaskModal={handleOpenEditTaskModal}
          refreshKey={refreshKey}
          setSnackbarOpen={setSnackbarOpen}
          setSnackbarMessage={setSnackbarMessage}
          setSnackbarSeverity={setSnackbarSeverity}
        />
      )}
      {currentView === 'projectTasks' && !selectedProjectId && (
        <Typography>Select a project to see tasks, or add a new project.</Typography>
      )}
    </Box>
  );
};

export default DashboardContent;
