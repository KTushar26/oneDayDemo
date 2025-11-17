import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Snackbar,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Switch,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate, Link } from "react-router-dom";
import { regexRules } from "../../utils/validators";
import { registerUser } from "../../api/registerApi";
import { useTheme } from "../../ThemeContext";

const REQUIRED_FIELDS = [
  { key: "username", label: "Full Name" },
  { key: "email", label: "Email Address" },
  { key: "password", label: "Password" },
];

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const { mode, toggleTheme } = useTheme();

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleFieldChange = (field, value) => {
    // Clear error for this field when user starts typing
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }

    // Update the field value
    if (field === "username") setUsername(value);
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
  };

  const validateFields = () => {
    const errors = {};

    // Check required fields
    for (const { key, label } of REQUIRED_FIELDS) {
      let value;
      if (key === "username") value = username;
      else if (key === "email") value = email;
      else if (key === "password") value = password;

      if (!value || value.trim() === "") {
        errors[key] = `${label} is required`;
      }
    }

    if (username && username.trim() !== "") {
      const usernameRegex = regexRules.user.username;
      if (!usernameRegex.test(username.trim())) {
        errors.username =
          "Name must be 2-50 characters and contain only letters and spaces";
      }
    }

    if (email && email.trim() !== "") {
      const emailRegex = regexRules.user.email;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address";
      }
    }

    if (password && password.trim() !== "") {
      const passwordRegex = regexRules.user.password;
      if (!passwordRegex.test(password.trim())) {
        errors.password = "Password must be at least 6 characters long";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateFields()) return;

    const {
      status,
      data: { success, message },
    } = await registerUser(username, email, password);

    if (status === 201 && success) {
      setSnackbarMessage(message);
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      setTimeout(() => navigate("/login"), 500);
    } else {
      setSnackbarMessage(message || "Registration failed");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography sx={{ color: "text.primary" }}>
          {mode === "dark" ? "Dark Mode" : "Light Mode"}
        </Typography>
        <Switch
          checked={mode === "dark"}
          onChange={toggleTheme}
          color="primary"
        />
      </Box>
      <Card
        elevation={0}
        sx={{
          maxWidth: 450,
          width: "100%",
          p: 2,
          pb: 0,
        }}
      >
        <CardContent>
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleRegister();
            }}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              fontSize="1.5rem"
            >
              Sign Up
            </Typography>

            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Your Full Name"
                value={username}
                onChange={(e) => handleFieldChange("username", e.target.value)}
                error={!!fieldErrors.username}
                helperText={fieldErrors.username}
              />
            </Box>

            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                error={!!fieldErrors.email}
                helperText={fieldErrors.email}
              />
            </Box>
            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                variant="outlined"
                type={showPassword ? "text" : "password"}
                placeholder="Create a Strong Password"
                value={password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                error={!!fieldErrors.password}
                helperText={fieldErrors.password}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleTogglePassword} edge="end">
                        {showPassword ? (
                          <VisibilityOff
                            fontSize="small"
                            sx={{ color: "text.placeholder" }}
                          />
                        ) : (
                          <Visibility
                            fontSize="small"
                            sx={{ color: "text.placeholder" }}
                          />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
              Already have an account?{" "}
              <Link
                to="/login"
                style={{ color: "primary.main", textDecoration: "none" }}
              >
                Login
              </Link>
            </Typography>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{
                py: 1.3,
                mt: 1,
                px: 8,
                fontSize: "1rem",
              }}
            >
              Register
            </Button>
          </Box>
        </CardContent>
      </Card>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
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

export default Register;
