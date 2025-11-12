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
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "../../../api/axios";
import { useAuth } from "../../../hooks/useAuth";
import { TASK_ENDPOINTS } from "../../../constants/apiEndpoints";
import ConfirmationDialog from "./ConfirmationDialog"; // Already exists

const ProjectTasks = ({
  projectId,
  handleOpenAddTaskModal,
  handleOpenEditTaskModal,
  refreshKey,
}) => {
  const { user } = useAuth();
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
    } catch (err) {
      console.error("Failed to update task status:", err);
      // Optionally, revert UI change or show error message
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
    return <Typography>Loading tasks...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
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
          <TableContainer sx={{ maxHeight: "70vh" }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{ padding: "4px 8px", backgroundColor: "#FFFACD" }}
                  >
                    Title
                  </TableCell>
                  <TableCell
                    sx={{ padding: "4px 8px", backgroundColor: "#FFFACD" }}
                  >
                    Description
                  </TableCell>
                  <TableCell
                    sx={{ padding: "4px 8px", backgroundColor: "#FFFACD" }}
                  >
                    Assigned To
                  </TableCell>
                  <TableCell
                    sx={{ padding: "4px 8px", backgroundColor: "#FFFACD" }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    sx={{ padding: "4px 8px", backgroundColor: "#FFFACD" }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTasks.map((task) => (
                  <TableRow key={task._id}>
                    <TableCell sx={{ padding: "4px 8px" }}>
                      {task.title}
                    </TableCell>
                    <TableCell sx={{ padding: "4px 8px" }}>
                      {task.description}
                    </TableCell>
                    <TableCell sx={{ padding: "4px 8px" }}>
                      {task.assignedTo?.username}
                    </TableCell>
                    <TableCell sx={{ padding: "4px 8px" }}>
                      <FormControl fullWidth>
                        <Select
                          size="small"
                          value={task.status}
                          sx={{ ".MuiInputBase-input": { padding: "4px 8px" } }}
                          onChange={(event) =>
                            handleStatusChange(event, task._id)
                          }
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="in-progress">In-Progress</MenuItem>
                          <MenuItem value="completed">Completed</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell sx={{ padding: "6px 16px" }}>
                      <IconButton onClick={() => handleOpenEditTaskModal(task)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDeleteClick(task)}>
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
