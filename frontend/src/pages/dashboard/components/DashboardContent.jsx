import React from 'react';
import { Box } from '@mui/material';
import ProjectTasks from './ProjectTasks';
import DashboardWelcome from './DashboardWelcome';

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
      {currentView === 'projectTasks' && selectedProjectId ? (
        <ProjectTasks
          projectId={selectedProjectId}
          handleOpenAddTaskModal={handleOpenAddTaskModal}
          handleOpenEditTaskModal={handleOpenEditTaskModal}
          refreshKey={refreshKey}
          setSnackbarOpen={setSnackbarOpen}
          setSnackbarMessage={setSnackbarMessage}
          setSnackbarSeverity={setSnackbarSeverity}
        />
      ) : (
        <DashboardWelcome />
      )}
    </Box>
  );
};

export default DashboardContent;
