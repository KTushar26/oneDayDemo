import React, { useState, useEffect } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import axios from "../../../api/axios";
import { useAuth } from "../../../hooks/useAuth";
import { PROJECT_ENDPOINTS } from "../../../constants/apiEndpoints";

const AddProjectModal = ({
  open,
  handleClose,
  onProjectAdded,
  onProjectUpdated,
  projectToEdit,
}) => {
  const { user } = useAuth();
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isEditMode = Boolean(projectToEdit);

  useEffect(() => {
    if (isEditMode) {
      setProjectName(projectToEdit.projectName);
      setDescription(projectToEdit.description);
    } else {
      setProjectName("");
      setDescription("");
    }
    setError(null);
  }, [projectToEdit, open]);

  const handleSubmit = async () => {
    if (!projectName || !description) {
      setError("Project name and description are required.");
      return;
    }

    setLoading(true);
    setError(null);

    const projectData = {
      userId: user._id,
      projectName,
      description,
    };

    try {
      let response;
      if (isEditMode) {
        response = await axios.put(
          PROJECT_ENDPOINTS.UPDATE_PROJECT(projectToEdit._id),
          projectData
        );
        if (response.data.success) {
          onProjectUpdated(response.data.result);
        } else {
          setError(response.data.message || "Failed to update project.");
        }
      } else {
        response = await axios.post(
          PROJECT_ENDPOINTS.CREATE_PROJECT,
          projectData
        );
        if (response.data.success) {
          onProjectAdded(response.data.result);
        } else {
          setError(response.data.message || "Failed to add project.");
        }
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `An error occurred while ${
            isEditMode ? "updating" : "adding"
          } the project.`
      );
      console.error(
        `Error ${isEditMode ? "updating" : "adding"} project:`,
        err
      );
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
      <DialogTitle>
        {isEditMode ? "Edit Project" : "Add New Project"}
      </DialogTitle>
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
            id="projectName"
            label="Project Name"
            type="text"
            fullWidth
            variant="outlined"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            error={!!error && !projectName}
            helperText={
              !!error && !projectName ? "Project name is required" : ""
            }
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
            "Update Project"
          ) : (
            "Add Project"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddProjectModal;
