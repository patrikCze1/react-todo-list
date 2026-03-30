import {
  ChakraProvider,
  ToastCloseTrigger,
  ToastIndicator,
  ToastRoot,
  ToastTitle,
  Toaster,
} from '@chakra-ui/react';
import {QueryClientProvider} from '@tanstack/react-query';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {HelmetProvider} from 'react-helmet-async';
import App from './App';
import {queryClient} from './api/queryClient';
import {toaster} from './components/ui/toaster';
import {AuthProvider} from './context/AuthContext';
import GlobalStyles from './GlobalStyles';
import WebVitals from './WebVitals';
import './i18n/i18n';
import theme from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ChakraProvider value={theme}>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <App />
          </AuthProvider>
        </QueryClientProvider>
        {/* @ts-expect-error Chakra v3 + React 19 children typing issue */}
        <Toaster toaster={toaster} width="240px">
          {(toast: {title?: React.ReactNode; description?: React.ReactNode}) => (
            <ToastRoot
              style={{
                minHeight: '40px',
                height: 'auto',
                display: 'flex',
                alignItems: 'center',
                color: 'white',
                padding: '0 16px',
              }}
            >
              <ToastIndicator />
              {/* @ts-expect-error Chakra v3 + React 19 children typing issue */}
              {toast.title && <ToastTitle color="white">{toast.title}</ToastTitle>}
              <ToastCloseTrigger />
            </ToastRoot>
          )}
        </Toaster>
        <GlobalStyles />
        <WebVitals showStatusInConsoleLog />
      </HelmetProvider>
    </ChakraProvider>
  </StrictMode>
);
