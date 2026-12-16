import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [currentView, setCurrentView] = useState('login'); // login, signup

  // Token synchronization
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleLoginSuccess = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setCurrentView('login');
  };

  // Views handling logic
  if (token) {
    // Dashboard ko token pass karna zaroori hai taaki wo API calls kar sake
    return <Dashboard onLogout={handleLogout} token={token} />;
  }

  if (currentView === 'signup') {
    return (
      <Signup
        switchToLogin={() => setCurrentView('login')}
      />
    );
  }

  return (
    <Login
      onLoginSuccess={handleLoginSuccess}
      switchToSignup={() => setCurrentView('signup')}
    />
  );
}