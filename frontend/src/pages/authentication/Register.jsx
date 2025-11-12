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
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate, Link } from "react-router-dom";
import { regexRules } from "../../utils/validators";
import { registerUser } from "../../api/registerApi";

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

    // Username validation
    if (username && username.trim() !== "") {
      const usernameRegex = regexRules.user.username;
      if (!usernameRegex.test(username.trim())) {
        errors.username =
          "Name must be 2-50 characters and contain only letters and spaces";
      }
    }

    // Email regex validation
    if (email && email.trim() !== "") {
      const emailRegex = regexRules.user.email;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address";
      }
    }

    // Password validation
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
      setTimeout(() => navigate("/login"), 2000); // Navigate after showing success
    } else {
      setSnackbarMessage(message || "Registration failed");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "background.default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Card
        elevation={0}
        sx={{
          maxWidth: 450,
          width: "100%",
          borderRadius: 3,
          backgroundColor: "#D1E5F4",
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
                sx={{
                  backgroundColor: "#EFF1F9",
                  borderRadius: 2,
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              />
              {fieldErrors.username && (
                <Typography color="error" fontSize={12} sx={{ mt: 0.5, ml: 1 }}>
                  {fieldErrors.username}
                </Typography>
              )}
            </Box>

            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                sx={{
                  backgroundColor: "#EFF1F9",
                  borderRadius: 2,
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
              />
              {fieldErrors.email && (
                <Typography color="error" fontSize={12} sx={{ mt: 0.5, ml: 1 }}>
                  {fieldErrors.email}
                </Typography>
              )}
            </Box>
            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                variant="outlined"
                type={showPassword ? "text" : "password"}
                placeholder="Create a Strong Password"
                value={password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                sx={{
                  backgroundColor: "#EFF1F9",
                  borderRadius: 2,
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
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
              {fieldErrors.password && (
                <Typography color="error" fontSize={12} sx={{ mt: 0.5, ml: 1 }}>
                  {fieldErrors.password}
                </Typography>
              )}
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
              Already have an account?{" "}
              <Link
                to="/login"
                style={{ color: "#5570F1", textDecoration: "none" }}
              >
                Login
              </Link>
            </Typography>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{
                textTransform: "none",
                py: 1.3,
                borderRadius: 2,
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
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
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
