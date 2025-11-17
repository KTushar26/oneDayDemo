import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  FormControl,
  Pagination,
  Button,
  IconButton,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "../../../api/axios";
import { useAuth } from "../../../hooks/useAuth";
import { TASK_ENDPOINTS } from "../../../constants/apiEndpoints";
import ConfirmationDialog from "./ConfirmationDialog";

const ProjectTasks = ({
  projectId,
  handleOpenAddTaskModal,
  handleOpenEditTaskModal,
  refreshKey,
  setSnackbarOpen,
  setSnackbarMessage,
  setSnackbarSeverity,
}) => {
  const { user } = useAuth();
  const theme = useTheme();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDeleteConfirm, setOpenDeleteConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const fetchProjectTasks = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      const response = await axios.get(
        TASK_ENDPOINTS.GET_TASKS_BY_PROJECT(projectId)
      );
      setTasks(response.data.result);
    } catch (err) {
      setError("Failed to fetch tasks for this project.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id && user?.token && projectId) {
      fetchProjectTasks();
    }
  }, [user, projectId, refreshKey]);

  const handleStatusChange = async (event, taskId) => {
    const newStatus = event.target.value;
    try {
      await axios.patch(TASK_ENDPOINTS.UPDATE_TASK_STATUS(taskId), {
        status: newStatus,
      });
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task
        )
      );
      setSnackbarMessage("Task status updated successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
    } catch (err) {
      console.error("Failed to update task status:", err);
      setSnackbarMessage("Failed to update task status.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setOpenDeleteConfirm(true);
  };

  const handleCloseDeleteConfirm = () => {
    setOpenDeleteConfirm(false);
  };

  const handleDeleteExited = () => {
    setTaskToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await axios.patch(TASK_ENDPOINTS.UPDATE_TASK(taskToDelete._id), {
        isDeleted: true,
      });
      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== taskToDelete._id)
      );
      handleCloseDeleteConfirm();
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const paginatedTasks = tasks.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "200px",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "200px",
        }}
      >
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" gutterBottom>
          Project Tasks
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAddTaskModal}
          className="button-3d"
        >
          Add Task
        </Button>
      </Box>
      {tasks.length === 0 ? (
        <Typography>No tasks found for this project.</Typography>
      ) : (
        <>
          <TableContainer
            className="card-3d"
            sx={{
              maxHeight: "70vh",
              borderRadius: "12px",
              boxShadow: theme.shadows[10],
              border: `1px solid ${alpha(theme.palette.text.primary, 0.12)}`,
              "&::-webkit-scrollbar": {
                width: "6px",
                height: "8px",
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
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${alpha(
                        theme.palette.text.primary,
                        0.12
                      )}`,
                      fontWeight: "bold",
                    }}
                  >
                    Title
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${alpha(
                        theme.palette.text.primary,
                        0.12
                      )}`,
                      fontWeight: "bold",
                    }}
                  >
                    Description
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${alpha(
                        theme.palette.text.primary,
                        0.12
                      )}`,
                      fontWeight: "bold",
                    }}
                  >
                    Assigned To
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${alpha(
                        theme.palette.text.primary,
                        0.12
                      )}`,
                      fontWeight: "bold",
                    }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{
                      backgroundColor: theme.palette.background.paper,
                      borderBottom: `2px solid ${alpha(
                        theme.palette.text.primary,
                        0.12
                      )}`,
                      fontWeight: "bold",
                    }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTasks.map((task, index) => (
                  <TableRow
                    key={task._id}
                    sx={{
                      "&:nth-of-type(odd)": {
                        backgroundColor: alpha(
                          theme.palette.text.primary,
                          0.05
                        ),
                      },
                      "&:hover": {
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      },
                      borderBottom: `1px solid ${alpha(
                        theme.palette.text.primary,
                        0.05
                      )}`,
                    }}
                  >
                    <TableCell sx={{ borderBottom: "none" }}>
                      {task.title}
                    </TableCell>
                    <TableCell sx={{ borderBottom: "none" }}>
                      {task.description}
                    </TableCell>
                    <TableCell sx={{ borderBottom: "none" }}>
                      {task.assignedTo?.username}
                    </TableCell>
                    <TableCell sx={{ borderBottom: "none" }}>
                      <FormControl fullWidth>
                        <Select
                          size="small"
                          value={task.status}
                          onChange={(event) =>
                            handleStatusChange(event, task._id)
                          }
                          sx={{
                            borderRadius: "8px",
                            color: theme.palette.getContrastText(
                              task.status === "pending"
                                ? alpha(theme.palette.status.pending, 0.7)
                                : task.status === "in-progress"
                                ? alpha(theme.palette.status.inProgress, 0.7)
                                : alpha(theme.palette.status.completed, 0.7)
                            ),
                            "& .MuiSelect-select": {
                              padding: "8px 12px",
                            },
                            backgroundColor:
                              task.status === "pending"
                                ? alpha(theme.palette.status.pending, 0.7)
                                : task.status === "in-progress"
                                ? alpha(theme.palette.status.inProgress, 0.7)
                                : alpha(theme.palette.status.completed, 0.7),
                          }}
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="in-progress">In-Progress</MenuItem>
                          <MenuItem value="completed">Completed</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell sx={{ borderBottom: "none" }}>
                      <IconButton
                        color="primary"
                        onClick={() => handleOpenEditTaskModal(task)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteClick(task)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Pagination
            count={Math.ceil(tasks.length / rowsPerPage)}
            page={page}
            onChange={handleChangePage}
            sx={{ mt: 2, display: "flex", justifyContent: "center" }}
          />
        </>
      )}
      <ConfirmationDialog
        open={openDeleteConfirm}
        handleClose={handleCloseDeleteConfirm}
        handleConfirm={handleConfirmDelete}
        onExited={handleDeleteExited}
        title="Confirm Task Deletion"
        description={`Are you sure you want to delete task "${taskToDelete?.title}"?`}
      />
    </Box>
  );
};

export default ProjectTasks;
