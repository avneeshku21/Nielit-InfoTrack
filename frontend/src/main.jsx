import { createRoot } from 'react-dom/client'
import './index.css'
import React from "react";
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return (
      <div style={{ minHeight: "100vh", background: "#050508", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "#fff", fontFamily: "sans-serif", gap: "1rem" }}>
        <h2>Something went wrong.</h2>
        <button onClick={() => window.location.href = "/"} style={{ padding: "10px 24px", background: "#6366f1", border: "none", borderRadius: "8px", color: "#fff", cursor: "pointer" }}>Go Home</button>
      </div>
    );
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
