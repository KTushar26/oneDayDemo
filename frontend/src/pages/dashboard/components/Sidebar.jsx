import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
} from "@mui/material";
import {
  Add as AddIcon,
  Folder as FolderIcon,
  Logout as LogoutIcon,
  Edit as EditIcon,
} from "@mui/icons-material";
import { useAuth } from "../../../hooks/useAuth";

const drawerWidth = 240;

const Sidebar = ({
  onAddProjectClick,
  projects,
  loadingProjects,
  errorProjects,
  onSelectProject,
  onLogoutClick,
  currentView,
  selectedProjectId,
  onEditProjectClick,
}) => {
  const { user } = useAuth();

  return (
    <Drawer
      variant="permanent"
      open={true}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#42a5f5", // Lighter blue background
          color: "#FFFFFF", // White text color for the entire drawer
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: (theme) => theme.spacing(0, 1),
          minHeight: (theme) => theme.mixins.toolbar.minHeight,
        }}
      >
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, ml: 2, color: "#FFFFFF" }} // White text for username
        >
          {user?.username}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} /> {/* Lighter divider */}
      <List>
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            onClick={onAddProjectClick}
            sx={{
              minHeight: 48,
              justifyContent: "initial",
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: 3,
                justifyContent: "center",
                color: "#FFFFFF", // White icon
              }}
            >
              <AddIcon />
            </ListItemIcon>
            <ListItemText primary="Add Project" sx={{ color: "#FFFFFF" }} /> {/* White text */}
          </ListItemButton>
        </ListItem>
        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} /> {/* Lighter divider */}
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            sx={{
              minHeight: 48,
              justifyContent: "initial",
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: 3,
                justifyContent: "center",
                color: "#FFFFFF", // White icon
              }}
            >
              <FolderIcon />
            </ListItemIcon>
            <ListItemText primary="Projects" sx={{ color: "#FFFFFF" }} /> {/* White text */}
          </ListItemButton>
        </ListItem>
        <List
          component="div"
          disablePadding
          sx={{ maxHeight: "300px", overflowY: "auto" }}
        >
          {loadingProjects && (
            <ListItem sx={{ pl: 4 }}>
              <CircularProgress size={20} sx={{ color: "#FFFFFF" }} /> {/* White spinner */}
              <ListItemText primary="Loading projects..." sx={{ ml: 2, color: "#FFFFFF" }} /> {/* White text */}
            </ListItem>
          )}
          {errorProjects && (
            <ListItem sx={{ pl: 4 }}>
              <Alert severity="error">{errorProjects}</Alert>
            </ListItem>
          )}
          {!loadingProjects && !errorProjects && projects.length === 0 && (
            <ListItem sx={{ pl: 4 }}>
              <ListItemText primary="No projects found." sx={{ color: "#FFFFFF" }} /> {/* White text */}
            </ListItem>
          )}
          {projects.map((project) => (
            <ListItem
              key={project._id}
              disablePadding
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
              onClick={() => onSelectProject(project)}
            >
              <ListItemButton
                selected={
                  currentView === "projectTasks" &&
                  selectedProjectId === project._id
                }
                sx={{
                  pl: 4,
                  flexGrow: 1,
                  "&.Mui-selected": {
                    backgroundColor: "rgba(255, 255, 255, 0.2)", // Lighter selected background
                  },
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)", // Lighter hover background
                  },
                }}
              >
                <ListItemText
                  primary={project.projectName}
                  primaryTypographyProps={{
                    style: {
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      color: "#FFFFFF", // White text
                    },
                  }}
                />
              </ListItemButton>
              <IconButton
                onClick={(e) => {
                  e.stopPropagation();
                  onEditProjectClick(project);
                }}
                size="small"
                sx={{ mr: 1, color: "#FFFFFF" }} // White icon
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} /> {/* Lighter divider */}
      <List>
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            onClick={onLogoutClick}
            sx={{
              minHeight: 48,
              justifyContent: "initial",
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: 3,
                justifyContent: "center",
                color: "#FFFFFF", // White icon
              }}
            >
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" sx={{ color: "#FFFFFF" }} /> {/* White text */}
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
