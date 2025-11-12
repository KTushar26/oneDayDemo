import { useState } from "react";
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
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { regexRules } from "../../utils/validators";
import { loginUser } from "../../api/loginApi";
import { useAuth } from "../../hooks/useAuth";

const REQUIRED_FIELDS = [
  { key: "email", label: "Email Address" },
  { key: "password", label: "Password" },
];

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const { login } = useAuth();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [isPreparingData, setIsPreparingData] = useState(false);

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleFieldChange = (field, value) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }


    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
  };

  const validateFields = () => {
    const errors = {};


    for (const { key, label } of REQUIRED_FIELDS) {
      const value = key === "email" ? email : password;
      if (!value || value.trim() === "") {
        errors[key] = `${label} is required`;
      }
    }

    if (email && email.trim() !== "") {
      const emailRegex = regexRules.login.email;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address";
      }
    }

    if (password && password.trim() !== "") {
      const passwordRegex = regexRules.login.password;
      if (!passwordRegex.test(password.trim())) {
        errors.password = "Password must be at least 6 characters long";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateFields()) return;

    try {
      setIsPreparingData(true);
      const response = await loginUser(email, password);
      if (response.success) {

        login(response.data.result);

        window.location.href = '/';
      } else {
        setSnackbarMessage(response.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error("Login error:", error);
      setSnackbarMessage("An unexpected error occurred during login.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setIsPreparingData(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "background.default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        px: 2,
      }}
    >
      <Card
        elevation={0}
        sx={{
          maxWidth: 450,
          width: "100%",
          borderRadius: 4,
          backgroundColor: "#D1E5F4",
          p: 3,
        }}
      >
        <CardContent>
          <Box
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Typography variant="h6" fontWeight={600} color="text.primary">
              Welcome back!
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3} mt={-2}>
              Login to your account
            </Typography>

            <Box sx={{ width: "100%" }}>
              <TextField
                fullWidth
                placeholder="Email Address"
                value={email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                variant="outlined"
                sx={{
                  backgroundColor: "#EFF1F9",
                  borderRadius: 2,
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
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
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => handleFieldChange("password", e.target.value)}
                variant="outlined"
                sx={{
                  backgroundColor: "#EFF1F9",
                  borderRadius: 2,
                  "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleTogglePassword} edge="end">
                        {showPassword ? (
                          <VisibilityOff sx={{ color: "text.placeholder" }} />
                        ) : (
                          <Visibility sx={{ color: "text.placeholder" }} />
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

            <Box sx={{ alignSelf: "flex-end", width: "100%" }}>
              <Typography
                variant="body2"
                component={Link}
                to="/recover"
                sx={{
                  textDecoration: "none",
                  color: "#5570F1",
                  fontSize: "0.875rem",
                  float: "right",
                  mt: -1,
                }}
              >
                Recover Password
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" my={2}>
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{ color: "#5570F1", textDecoration: "none" }}
              >
                Sign Up
              </Link>
            </Typography>

            <Button
              type="submit"
              size="large"
              variant="contained"
              color="primary"
              disabled={isPreparingData}
              sx={{
                textTransform: "none",
                borderRadius: 2,
                fontSize: "1rem",
                px: 8,
              }}
            >
              {isPreparingData ? <CircularProgress size={24} /> : "Login"}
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

export default Login;
