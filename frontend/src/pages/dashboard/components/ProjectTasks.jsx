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
import { useTheme } from "@mui/material/styles";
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px', 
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
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '200px', // Adjust as needed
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
        >
          Add Task
        </Button>
      </Box>
      {tasks.length === 0 ? (
        <Typography>No tasks found for this project.</Typography>
      ) : (
        <>
          <TableContainer
            sx={{
              maxHeight: "70vh",
              "&::-webkit-scrollbar": {
                width: "8px",
                height: "8px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: theme.palette.grey[200],
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: theme.palette.grey[400],
                borderRadius: "4px",
              },
            }}
          >
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{ backgroundColor: theme.palette.background.tableHeader }}
                  >
                    Title
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: theme.palette.background.tableHeader }}
                  >
                    Description
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: theme.palette.background.tableHeader }}
                  >
                    Assigned To
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: theme.palette.background.tableHeader }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{ backgroundColor: theme.palette.background.tableHeader }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTasks.map((task) => (
                  <TableRow key={task._id}>
                    <TableCell>
                      {task.title}
                    </TableCell>
                    <TableCell>
                      {task.description}
                    </TableCell>
                    <TableCell>
                      {task.assignedTo?.username}
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth>
                        <Select
                          size="small"
                          value={task.status}
                          onChange={(event) =>
                            handleStatusChange(event, task._id)
                          }
                          sx={{
                            backgroundColor:
                              task.status === 'pending'
                                ? theme.palette.status.pending
                                : task.status === 'in-progress'
                                ? theme.palette.status.inProgress
                                : theme.palette.status.completed,
                          }}
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="in-progress">In-Progress</MenuItem>
                          <MenuItem value="completed">Completed</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleOpenEditTaskModal(task)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDeleteClick(task)}>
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
