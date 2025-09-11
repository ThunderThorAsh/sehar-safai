// frontend/src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Button, Typography } from '@mui/material';

// Import all your components
import AdminDashboard from './components/AdminDashboard';
import AdminLoginScreen from './components/AdminLoginScreen';
import GuestInterface from './components/GuestInterface';
// import MapController from './components/MapController'; // Not directly used here, but imported in AdminDashboard
// import ReportForm from './components/ReportForm'; // Not directly used here, but imported in UserDashboard/Guest
import UserDashboard from './components/UserDashboard';
import UserLoginScreen from './components/UserLoginScreen';

function App() {
  const [username, setUsername] = useState(null); // State for regular user
  const [adminLoggedIn, setAdminLoggedIn] = useState(false); // State for admin

  const handleUserLogin = (user) => {
    setUsername(user);
  };

  const handleAdminLogin = (status) => {
    setAdminLoggedIn(status);
  };

  const handleLogout = () => {
    setUsername(null);
    setAdminLoggedIn(false);
  };

  return (
    <Router>
      <nav style={{ padding: '10px', background: '#f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{display: 'flex', gap: '15px'}}>
          <Link to="/">Home</Link>
          {adminLoggedIn && <Link to="/admin">Admin Dashboard</Link>} {/* Only show if admin is logged in */}
        </div>
        {username || adminLoggedIn ? (
          <div>
            <span style={{ marginRight: '10px', fontWeight: 'bold' }}>
              Logged in as: {username ? username : 'Admin'}
            </span>
            <Button onClick={handleLogout} variant="outlined" size="small">Logout</Button>
          </div>
        ) : (
          <div style={{display: 'flex', gap: '15px'}}>
            <Link to="/user-login">User Login</Link>
            <Link to="/guest">Submit as Guest</Link>
            <Link to="/admin-login">Admin Login</Link>
          </div>
        )}
      </nav>
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={
            <div style={{textAlign: 'center', marginTop: '50px'}}>
              <Typography variant="h3">Welcome to City Reporter</Typography>
              <Typography variant="h6" sx={{mt: 2}}>Please login or submit a complaint as a guest.</Typography>
            </div>
          } />
          <Route path="/user-login" element={<UserLoginScreen onLogin={handleUserLogin} />} />
          <Route path="/guest" element={<GuestInterface />} />
          <Route path="/admin-login" element={<AdminLoginScreen onLogin={handleAdminLogin} />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            username ? <UserDashboard username={username} /> : <Navigate to="/user-login" replace />
          } />
          <Route path="/admin" element={
            adminLoggedIn ? <AdminDashboard /> : <Navigate to="/admin-login" replace />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;