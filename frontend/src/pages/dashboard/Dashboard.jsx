import React, { useState, useEffect } from "react";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  Switch,
} from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import AddProjectModal from "./components/AddProjectModal";
import AddTaskModal from "./components/AddTaskModal";
import ConfirmationDialog from "./components/ConfirmationDialog";
import axios from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import { PROJECT_ENDPOINTS } from "../../constants/apiEndpoints";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../../ThemeContext";

const drawerWidth = 240;

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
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
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const { mode, toggleTheme } = useTheme();

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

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
          setErrorProjects(
            response.data.message || "Failed to fetch projects."
          );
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
    if (projectId) {
      setSelectedProjectId(projectId);
      setCurrentView("projectTasks");
    } else {
      setCurrentView("projectTasks");
      setSelectedProjectId(null);
    }
  }, [projectId]);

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
    setSnackbarMessage("Project added successfully!");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
    handleCloseAddProjectModal();
  };

  const handleProjectUpdated = (updatedProject) => {
    setProjects((prevProjects) =>
      prevProjects.map((p) =>
        p._id === updatedProject._id ? updatedProject : p
      )
    );
    setSnackbarMessage("Project updated successfully!");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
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
    setSnackbarMessage("Task added successfully!");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
    handleCloseAddTaskModal();
  };

  const handleTaskUpdated = (updatedTask) => {
    setRefreshKey((oldKey) => oldKey + 1);
    setSnackbarMessage("Task updated successfully!");
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
    handleCloseAddTaskModal();
  };

  const handleSelectProject = (project) => {
    navigate(`/dashboard/project/${project._id}`);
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
    <Box
      sx={{
        display: "flex",
        bgcolor: "background.default",
        minHeight: "100vh",
      }}
    >
      <CssBaseline />
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: `calc(100% - ${drawerWidth}px)`,
          marginLeft: `${drawerWidth}px`,
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, color: "text.primary" }}
          >
            Dashboard
          </Typography>
          <Typography sx={{ color: "text.primary" }}>
            {mode === "dark" ? "Dark Mode" : "Light Mode"}
          </Typography>
          <Switch
            checked={mode === "light"}
            onChange={toggleTheme}
            color="primary"
          />
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
            >
              <AccountCircle sx={{ color: "text.primary" }} />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              sx={{
                "& .MuiPaper-root": {
                  minWidth: 180,
                },
              }}
            >
              <MenuItem disabled>
                <ListItemText primary={user?.username} />
              </MenuItem>
              <MenuItem
                onClick={() => {
                  handleClose();
                  handleOpenLogoutConfirm();
                }}
              >
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText primary="Logout" />
              </MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>
      <Sidebar
        onAddProjectClick={handleOpenAddProjectModal}
        onEditProjectClick={handleOpenEditProjectModal}
        projects={projects}
        loadingProjects={loadingProjects}
        errorProjects={errorProjects}
        onSelectProject={handleSelectProject}
        currentView={currentView}
        selectedProjectId={selectedProjectId}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 2,
          marginTop: 8,
        }}
      >
        <DashboardContent
          currentView={currentView}
          selectedProjectId={selectedProjectId}
          handleOpenAddTaskModal={handleOpenAddTaskModal}
          handleOpenEditTaskModal={handleOpenEditTaskModal}
          refreshKey={refreshKey}
          setSnackbarOpen={setSnackbarOpen}
          setSnackbarMessage={setSnackbarMessage}
          setSnackbarSeverity={setSnackbarSeverity}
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
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Dashboard;
