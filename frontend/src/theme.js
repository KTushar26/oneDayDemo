import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#007BFF',
    },
    secondary: {
      main: '#00BFFF',
    },
    background: {
      default: '#2C2C2C',
      paper: '#2C2C2C',
      sidebar: '#252525',
    },
    text: {
      primary: '#E0E0E0',
      secondary: '#B0B0B0',
    },
    status: {
      pending: '#FFA500',
      inProgress: '#007BFF',
      completed: '#28A745',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 700,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 12,
          fontWeight: 600,
          boxShadow: '9px 9px 16px #1a1a1a, -9px -9px 16px #3e3e3e',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: 'inset 9px 9px 16px #1a1a1a, inset -9px -9px 16px #3e3e3e',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#2C2C2C',
            boxShadow: 'inset 9px 9px 16px #1a1a1a, inset -9px -9px 16px #3e3e3e',
            '& fieldset': {
              border: 'none',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#B0B0B0',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#007BFF',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          backgroundColor: '#2C2C2C',
          boxShadow: '20px 20px 60px #1a1a1a, -20px -20px 60px #3e3e3e',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '25px 25px 70px #1a1a1a, -25px -25px 70px #3e3e3e',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#252525',
          boxShadow: '5px 5px 10px #1a1a1a, -5px -5px 10px #3e3e3e',
        },
      },
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#00C49F',
    },
    secondary: {
      main: '#FF8042',
    },
    background: {
      default: '#E0E5EC',
      paper: '#E0E5EC',
      sidebar: '#E0F2F1', // Very light teal
    },
    text: {
      primary: '#555',
      secondary: '#777',
    },
    status: {
      pending: '#FFC107',
      inProgress: '#00C49F',
      completed: '#4CAF50',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 700,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 12,
          fontWeight: 600,
          boxShadow: '9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: 'inset 9px 9px 16px #a3b1c6, inset -9px -9px 16px #ffffff',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: '#E0E5EC',
            boxShadow: 'inset 9px 9px 16px #a3b1c6, inset -9px -9px 16px #ffffff',
            '& fieldset': {
              border: 'none',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#555',
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#00C49F',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          backgroundColor: '#E0E5EC',
          boxShadow: '20px 20px 60px #bebebe, -20px -20px 60px #ffffff',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '25px 25px 70px #bebebe, -25px -25px 70px #ffffff',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#E0F2F1', // Very light teal
          boxShadow: '5px 5px 10px #a3b1c6, -5px -5px 10px #ffffff',
        },
      },
    },
  },
});
