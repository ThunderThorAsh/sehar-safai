// frontend/src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Button, Typography } from '@mui/material';
import backgroundImage from './bg.jpg';
import './App.css';
import logoImage from './favicon.png'
// Import all your components
import AdminDashboard from './components/AdminDashboard';
import AdminLoginScreen from './components/AdminLoginScreen';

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
      <nav style={{ padding: '10px', background: "purple", display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/">
      <img
        src={logoImage}
        alt="Sehar Safai Logo"
        style={{ height: '20px', width: 'auto', display: 'flex' }} // Adjust the size as needed
      />
    </Link>
          <Link to="/" className="nav-link">Sehar Safai</Link>
          {adminLoggedIn && <Link to="/admin" className="nav-link">Admin Dashboard</Link>} {/* Only show if admin is logged in */}
        </div>
        {username || adminLoggedIn ? (
          <div>
            <span style={{ marginRight: '10px', fontWeight: 'bold' }}>
              Logged in as: {username ? username : 'Admin'}
            </span>
            <Button onClick={handleLogout} variant="outlined" size="small" style={{color:"white"}}>Logout</Button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '15px', color: 'white' }}>
            <Link to="/user-login" className="nav-link">User Login</Link>

            <Link to="/admin-login" className="nav-link">Admin Login</Link>
          </div>
        )}
      </nav>
     
        <Routes>
          <Route path="/" element={
            <div  style={{ textAlign: 'center',background:"green"}}>
              <Typography variant="h3" style={{ color: 'yellow',}} className='desc'>Sehar Safai Aapke Dwar</Typography>
              <Typography variant="h5" sx={{ mt: 2, color: "yellow" }}><Link to="/user-login" className="nav-link">Please login to complaint your report.</Link></Typography>
            </div>
          } />
          <Route path="/user-login" element={<UserLoginScreen onLogin={handleUserLogin} />} />

          <Route path="/admin-login" element={<AdminLoginScreen onLogin={handleAdminLogin} />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            username ? <UserDashboard username={username} /> : <Navigate to="/user-login" replace />
          } />
          <Route path="/admin" element={
            adminLoggedIn ? <AdminDashboard /> : <Navigate to="/admin-login" replace />
          } />
        </Routes>
         <div style={{
       
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: '',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'bottom',
        minHeight: '100vh' // Ensures the background covers the full screen height
      }}>
      </div>
    </Router>
  );
}

export default App;