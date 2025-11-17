import React, { useState, useEffect } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import axios from "../../../api/axios";
import { useAuth } from "../../../hooks/useAuth";
import {
  TASK_ENDPOINTS,
  USER_ENDPOINTS,
} from "../../../constants/apiEndpoints";

const AddTaskModal = ({
  open,
  handleClose,
  onTaskAdded,
  onTaskUpdated,
  projectId,
  taskToEdit,
}) => {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isEditMode = Boolean(taskToEdit);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(USER_ENDPOINTS.GET_ALL_USERS);
        setUsers(response.data.data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users for assignment.");
      }
    };

    if (open) {
      fetchUsers();
      if (isEditMode) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
        setAssignedTo(taskToEdit.assignedTo._id);
      } else {
        setTitle("");
        setDescription("");
        setAssignedTo("");
      }
      setError(null);
    }
  }, [taskToEdit, open]);

  const handleSubmit = async () => {
    if (!title || !description || !assignedTo) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    setError(null);

    const taskData = {
      projectId,
      title,
      description,
      assignedTo,
    };

    try {
      let response;
      if (isEditMode) {
        response = await axios.patch(
          TASK_ENDPOINTS.UPDATE_TASK(taskToEdit._id),
          taskData
        );
        if (response.data.success) {
          onTaskUpdated(response.data.result);
        } else {
          setError(response.data.message || "Failed to update task.");
        }
      } else {
        response = await axios.post(TASK_ENDPOINTS.CREATE_TASK, taskData);
        if (response.data.success) {
          onTaskAdded(response.data.result);
        } else {
          setError(response.data.message || "Failed to add task.");
        }
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `An error occurred while ${
            isEditMode ? "updating" : "adding"
          } the task.`
      );
      console.error(`Error ${isEditMode ? "updating" : "adding"} task:`, err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      PaperProps={{ className: "card-3d" }}
    >
      <DialogTitle>{isEditMode ? "Edit Task" : "Add New Task"}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Box component="form" noValidate autoComplete="off" sx={{ mt: 1 }}>
          <TextField
            autoFocus
            margin="dense"
            id="title"
            label="Task Title"
            type="text"
            fullWidth
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={!!error && !title}
            helperText={!!error && !title ? "Task title is required" : ""}
          />
          <TextField
            margin="dense"
            id="description"
            label="Description"
            type="text"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            sx={{ mt: 2 }}
            error={!!error && !description}
            helperText={
              !!error && !description ? "Description is required" : ""
            }
          />
          <FormControl fullWidth margin="dense" sx={{ mt: 2 }}>
            <InputLabel id="assignedTo-label">Assigned To</InputLabel>
            <Select
              labelId="assignedTo-label"
              id="assignedTo"
              value={assignedTo}
              label="Assigned To"
              onChange={(e) => setAssignedTo(e.target.value)}
              error={!!error && !assignedTo}
            >
              {users.length === 0 ? (
                <MenuItem disabled>No users available</MenuItem>
              ) : (
                users.map((u) => (
                  <MenuItem key={u._id} value={u._id}>
                    {u.username}
                  </MenuItem>
                ))
              )}
            </Select>
            {!!error && !assignedTo && (
              <Typography color="error" variant="caption">
                Assigned To is required
              </Typography>
            )}
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions
        sx={{
          borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          p: "16px 24px",
        }}
      >
        <Button
          onClick={handleClose}
          disabled={loading}
          variant="outlined"
          color="secondary"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          className="button-3d"
        >
          {loading ? (
            <CircularProgress size={24} />
          ) : isEditMode ? (
            "Update Task"
          ) : (
            "Add Task"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTaskModal;
