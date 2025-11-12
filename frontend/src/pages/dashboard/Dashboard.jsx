import React, { useState, useEffect } from "react";
import { Box, CssBaseline, AppBar, Toolbar, Typography } from "@mui/material";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import AddProjectModal from "./components/AddProjectModal";
import AddTaskModal from "./components/AddTaskModal";
import ConfirmationDialog from "./components/ConfirmationDialog";
import axios from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import { PROJECT_ENDPOINTS, USER_ENDPOINTS } from "../../constants/apiEndpoints";

const drawerWidth = 240;

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [openAddProjectModal, setOpenAddProjectModal] = useState(false);
  const [openAddTaskModal, setOpenAddTaskModal] = useState(false);
  const [openLogoutConfirm, setOpenLogoutConfirm] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [errorProjects, setErrorProjects] = useState(null);
  const [currentView, setCurrentView] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [projectToEdit, setProjectToEdit] = useState(null);
  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      if (!user?._id) return;
      setLoadingProjects(true);
      setErrorProjects(null);
      try {
        const response = await axios.get(
          PROJECT_ENDPOINTS.GET_PROJECTS_BY_USER(user._id)
        );
        if (response.data.success) {
          setProjects(response.data.result);
        } else {
          setErrorProjects(response.data.message || "Failed to fetch projects.");
        }
      } catch (err) {
        setErrorProjects(
          err.response?.data?.message ||
            "An error occurred while fetching projects."
        );
        console.error("Error fetching projects:", err);
      } finally {
        setLoadingProjects(false);
      }
    };
    fetchProjects();
  }, [user?._id, refreshKey]);

  useEffect(() => {
    const fetchDefaultProject = async () => {
      if (!user?._id) return;
      try {
        const response = await axios.get(
          USER_ENDPOINTS.GET_DEFAULT_PROJECT(user._id)
        );
        if (response.data.success && response.data.result.projectId) {
          setSelectedProjectId(response.data.result.projectId);
          setCurrentView("projectTasks");
        } else {
          setCurrentView("projectTasks");
        }
      } catch (err) {
        console.error("Error fetching default project:", err);
        setCurrentView("projectTasks");
      }
    };
    fetchDefaultProject();
  }, [user?._id]);

  const handleOpenAddProjectModal = () => {
    setProjectToEdit(null);
    setOpenAddProjectModal(true);
  };

  const handleOpenEditProjectModal = (project) => {
    setProjectToEdit(project);
    setOpenAddProjectModal(true);
  };

  const handleCloseAddProjectModal = () => {
    setOpenAddProjectModal(false);
    setProjectToEdit(null);
  };

  const handleProjectAdded = (newProject) => {
    setProjects((prevProjects) => [...prevProjects, newProject]);
    handleCloseAddProjectModal();
  };

  const handleProjectUpdated = (updatedProject) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) =>
        p._id === updatedProject._id ? updatedProject : p
      )
    );
    handleCloseAddProjectModal();
  };

  const handleOpenAddTaskModal = () => {
    setTaskToEdit(null);
    setOpenAddTaskModal(true);
  };

  const handleOpenEditTaskModal = (task) => {
    setTaskToEdit(task);
    setOpenAddTaskModal(true);
  };

  const handleCloseAddTaskModal = () => {
    setOpenAddTaskModal(false);
    setTaskToEdit(null);
  };

  const handleTaskAdded = (newTask) => {
    setRefreshKey((oldKey) => oldKey + 1);
    handleCloseAddTaskModal();
  };

  const handleTaskUpdated = (updatedTask) => {
    setRefreshKey((oldKey) => oldKey + 1);
    handleCloseAddTaskModal();
  };

  const handleSelectProject = (project) => {
    setCurrentView("projectTasks");
    setSelectedProjectId(project._id);
  };

  const handleOpenLogoutConfirm = () => {
    setOpenLogoutConfirm(true);
  };

  const handleCloseLogoutConfirm = () => {
    setOpenLogoutConfirm(false);
  };

  const handleConfirmLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error during logout:", error);
    } finally {
      handleCloseLogoutConfirm();
      window.location.href = "/login";
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        elevation={0} // Removed elevation for a simpler look
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: `calc(100% - ${drawerWidth}px)`,
          marginLeft: `${drawerWidth}px`,
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Sidebar
        onAddProjectClick={handleOpenAddProjectModal}
        onEditProjectClick={handleOpenEditProjectModal}
        projects={projects}
        loadingProjects={loadingProjects}
        errorProjects={errorProjects}
        onSelectProject={handleSelectProject}
        onLogoutClick={handleOpenLogoutConfirm}
        currentView={currentView}
        selectedProjectId={selectedProjectId}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          marginTop: (theme) => `${theme.mixins.toolbar.minHeight}px`,
        }}
      >
        <DashboardContent
          currentView={currentView}
          selectedProjectId={selectedProjectId}
          handleOpenAddTaskModal={handleOpenAddTaskModal}
          handleOpenEditTaskModal={handleOpenEditTaskModal}
          refreshKey={refreshKey}
        />
      </Box>
      <AddProjectModal
        open={openAddProjectModal}
        handleClose={handleCloseAddProjectModal}
        onProjectAdded={handleProjectAdded}
        onProjectUpdated={handleProjectUpdated}
        projectToEdit={projectToEdit}
      />
      {selectedProjectId && (
        <AddTaskModal
          open={openAddTaskModal}
          handleClose={handleCloseAddTaskModal}
          onTaskAdded={handleTaskAdded}
          onTaskUpdated={handleTaskUpdated}
          projectId={selectedProjectId}
          taskToEdit={taskToEdit}
        />
      )}
      <ConfirmationDialog
        open={openLogoutConfirm}
        handleClose={handleCloseLogoutConfirm}
        handleConfirm={handleConfirmLogout}
        title="Confirm Logout"
        description="Are you sure you want to log out?"
      />
    </Box>
  );
};

export default Dashboard;
