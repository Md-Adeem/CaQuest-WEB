import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './features/auth/context/AuthContext';
import { ThemeProvider } from './shared/context/ThemeContext';
import ErrorBoundary from './shared/components/ErrorBoundary';
import ScrollToTop from './shared/components/ScrollToTop';
import './styles/index.css';
import './styles/theme.css';
import './styles/navigation.css';
import './styles/components.css';

import { GoogleOAuthProvider } from '@react-oauth/google';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}>
      <ErrorBoundary>
        <HelmetProvider>
          <BrowserRouter>
            <ScrollToTop />
            <AuthProvider>
              <ThemeProvider>
                <App />
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 3000,
                    style: {
                      background: 'var(--cq-surface)',
                      color: 'var(--cq-text)',
                      border: '1px solid var(--cq-line)',
                      boxShadow: 'var(--cq-shadow)',
                      borderRadius: '10px',
                      fontSize: '14px',
                    },
                    success: {
                      iconTheme: { primary: '#22c55e', secondary: '#fff' },
                    },
                    error: {
                      duration: 4000,
                      iconTheme: { primary: '#ef4444', secondary: '#fff' },
                    },
                  }}
                />
              </ThemeProvider>
            </AuthProvider>
          </BrowserRouter>
        </HelmetProvider>
      </ErrorBoundary>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
