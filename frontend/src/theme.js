import { createTheme } from '@mui/material/styles';
import { orange, blue, green } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0b2643ff',
    },
    secondary: {
      main: '#D4C9BE',
    },
    background: {
      default: '#030303',
      paper: '#121212',
      tableHeader: '#272727',
      sidebar: '#0b2643ff',
    },
    text: {
      primary: '#F1EFEC',
      secondary: '#D4C9BE',
    },
    status: {
      pending: orange[400],
      inProgress: blue[400],
      completed: green[400],
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h6: {
      fontWeight: 600,
    },
    body2: {
      fontSize: '0.875rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#272727',
            '& fieldset': {
              borderColor: 'transparent',
            },
            '&:hover fieldset': {
              borderColor: 'transparent',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#123458',
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#121212',
        },
      },
    },
  },
});

export default theme;
