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
  Avatar,
} from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";
import {
  Add as AddIcon,
  Folder as FolderIcon,
  Edit as EditIcon,
  Dashboard as DashboardIcon,
} from "@mui/icons-material";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = ({
  onAddProjectClick,
  projects,
  loadingProjects,
  errorProjects,
  onSelectProject,
  currentView,
  selectedProjectId,
  onEditProjectClick,
}) => {
  const { user } = useAuth();
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      open={true}
      className="card-3d"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: theme.palette.background.sidebar,
          color: theme.palette.text.primary,
          borderRight: `1px solid ${theme.palette.divider}`,
          boxShadow: theme.shadows[10],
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
        <Avatar sx={{ mr: 2 }}>{user?.username.charAt(0)}</Avatar>
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, color: theme.palette.text.primary }}
        >
          {user?.username}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: alpha(theme.palette.text.primary, 0.3) }} />
      <List>
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            onClick={() => navigate("/dashboard")}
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
                color: theme.palette.text.primary,
              }}
            >
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText
              primary="Dashboard"
              sx={{ color: theme.palette.text.primary }}
            />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            onClick={onAddProjectClick}
            className="button-3d"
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
                color: theme.palette.text.primary,
              }}
            >
              <AddIcon />
            </ListItemIcon>
            <ListItemText
              primary="Add Project"
              sx={{ color: theme.palette.text.primary }}
            />
          </ListItemButton>
        </ListItem>
        <Divider
          sx={{ my: 1, borderColor: alpha(theme.palette.text.primary, 0.3) }}
        />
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
                color: theme.palette.text.primary,
              }}
            >
              <FolderIcon />
            </ListItemIcon>
            <ListItemText
              primary="Projects"
              sx={{ color: theme.palette.text.primary }}
            />
          </ListItemButton>
        </ListItem>
        <List
          component="div"
          disablePadding
          sx={{
            maxHeight: "65dvh",
            overflowY: "auto",
            "&::-webkit-scrollbar": {
              width: "8px",
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: alpha(theme.palette.text.primary, 0.1),
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: alpha(theme.palette.text.primary, 0.3),
              borderRadius: "4px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: alpha(theme.palette.text.primary, 0.5),
            },
          }}
        >
          {loadingProjects && (
            <ListItem sx={{ pl: 4 }}>
              <CircularProgress
                size={20}
                sx={{ color: theme.palette.text.primary }}
              />
              <ListItemText
                primary="Loading projects..."
                sx={{ ml: 2, color: theme.palette.text.primary }}
              />
            </ListItem>
          )}
          {errorProjects && (
            <ListItem sx={{ pl: 4 }}>
              <Alert severity="error">{errorProjects}</Alert>
            </ListItem>
          )}
          {!loadingProjects && !errorProjects && projects.length === 0 && (
            <ListItem sx={{ pl: 4 }}>
              <ListItemText
                primary="No projects found."
                sx={{ color: theme.palette.text.primary }}
              />
            </ListItem>
          )}
          {projects.map((project) => (
            <ListItem
              key={project._id}
              disablePadding
              sx={{ display: "block" }}
            >
              <ListItemButton
                selected={
                  currentView === "projectTasks" &&
                  selectedProjectId === project._id
                }
                onClick={() => onSelectProject(project)}
                sx={{
                  pl: 4,
                  "&.Mui-selected": {
                    backgroundColor: alpha(theme.palette.text.primary, 0.1),
                  },
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.text.primary, 0.05),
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
                      color: theme.palette.text.primary,
                    },
                  }}
                />
                <IconButton
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditProjectClick(project);
                  }}
                  size="small"
                  sx={{ color: theme.palette.text.primary }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: alpha(theme.palette.text.primary, 0.3) }} />
    </Drawer>
  );
};

export default Sidebar;
