import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';

// Simple protected route wrapper
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/" replace />;
};

const LoginWrapper = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const handleSuccess = () => {
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/dashboard');
  };
  return <LoginPage onLoginSuccess={handleSuccess} />;
};

function App() {
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/'; // Redirect to root for clean state
  };

  return (
    <Router>
      <div className="min-h-screen font-sans">
        <Routes>
          <Route
            path="/"
            element={<LoginWrapper />}
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />
          {/* Catch all redirect to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
