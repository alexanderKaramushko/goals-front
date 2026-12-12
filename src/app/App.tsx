/* eslint-disable @typescript-eslint/no-shadow */
import HelpIcon from '@mui/icons-material/Help';
import { Box, CssBaseline, IconButton, Tooltip } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import { SnackbarProvider } from 'notistack';
import { RouterProvider } from 'react-router';

import { queryClient } from 'shared/libs/query-client';
import { useAdaptive } from 'shared/utils';

import './global.css';

import { AuthProvider } from './auth';
import { router } from './routing/router';
import { theme } from './theme';

function ReleaseInfo() {
  const { isMobile } = useAdaptive();

  return (
    <Box sx={{ bottom: 24, cursor: 'pointer', position: 'fixed', right: 24 }}>
      <Tooltip
        describeChild={isMobile}
        enterTouchDelay={0}
        placement="left"
        title={`Версия:\u00A0${import.meta.env.VITE_VERSION.slice(0, 7)}`}
      >
        {isMobile ? (
          <IconButton aria-label="Информация о релизе" sx={{ height: 44, width: 44 }}>
            <HelpIcon sx={{ color: (theme) => theme.palette.grey['600'] }} />
          </IconButton>
        ) : (
          <HelpIcon sx={{ color: (theme) => theme.palette.grey['600'] }} />
        )}
      </Tooltip>
    </Box>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider theme={theme}>
          <SnackbarProvider
            anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
            autoHideDuration={2000}
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <CssBaseline />
              <RouterProvider router={router} />
            </LocalizationProvider>
          </SnackbarProvider>
          <ReleaseInfo />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
