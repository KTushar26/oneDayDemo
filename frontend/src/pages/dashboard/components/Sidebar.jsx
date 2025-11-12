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
          backgroundColor: "#42a5f5", 
          color: "#FFFFFF", 
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: 2,
        }}
      >
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, ml: 2, color: "#FFFFFF" }} 
        >
          {user?.username}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} /> 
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
                color: "#FFFFFF", 
              }}
            >
              <AddIcon />
            </ListItemIcon>
            <ListItemText primary="Add Project" sx={{ color: "#FFFFFF" }} />
          </ListItemButton>
        </ListItem>
        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} />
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
                color: "#FFFFFF", 
              }}
            >
              <FolderIcon />
            </ListItemIcon>
            <ListItemText primary="Projects" sx={{ color: "#FFFFFF" }} /> 
          </ListItemButton>
        </ListItem>
        <List
          component="div"
          disablePadding
          sx={{ maxHeight: "300px", overflowY: "auto" }}
        >
          {loadingProjects && (
            <ListItem sx={{ pl: 4 }}>
              <CircularProgress size={20} sx={{ color: "#FFFFFF" }} /> 
              <ListItemText primary="Loading projects..." sx={{ ml: 2, color: "#FFFFFF" }} /> 
            </ListItem>
          )}
          {errorProjects && (
            <ListItem sx={{ pl: 4 }}>
              <Alert severity="error">{errorProjects}</Alert>
            </ListItem>
          )}
          {!loadingProjects && !errorProjects && projects.length === 0 && (
            <ListItem sx={{ pl: 4 }}>
              <ListItemText primary="No projects found." sx={{ color: "#FFFFFF" }} /> 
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
                    backgroundColor: "rgba(255, 255, 255, 0.5)", 
                  },
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)", 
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
                      color: "#FFFFFF", 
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
                sx={{ mr: 1, color: "#FFFFFF" }} 
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }} /> 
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
                color: "#FFFFFF", 
              }}
            >
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" sx={{ color: "#FFFFFF" }} /> 
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
