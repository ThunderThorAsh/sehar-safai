// frontend/src/components/AdminLoginScreen.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Container, Typography, Paper } from '@mui/material';

const AdminLoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Hardcoded admin credentials for this project
    const adminUser = 'thunderAsh';
    const adminPass = 'sih25';

    if (username === adminUser && password === adminPass) {
      onLogin(true); // Set admin as logged in
      navigate('/admin');
    } else {
      alert('Invalid username or password.');
    }
  };

  return (
    <Container component={Paper} elevation={3} sx={{ padding: '20px', marginTop: '20px', maxWidth: '400px' }}>
      <Typography variant="h4" gutterBottom>Admin Login</Typography>
      <form onSubmit={handleLogin}>
        <TextField
          label="Username"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          margin="normal"
          required
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          margin="normal"
          required
        />
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Log In
        </Button>
      </form>
    </Container>
  );
};

export default AdminLoginScreen;