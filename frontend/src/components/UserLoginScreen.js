// frontend/src/components/UserLoginScreen.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Container, Typography, Paper } from '@mui/material';

const UserLoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username) {
      onLogin(username);
      navigate('/dashboard');
    } else {
      alert('Please enter a username.');
    }
  };

  return (
    <Container component={Paper} elevation={3} sx={{ padding: '20px', marginTop: '20px', maxWidth: '400px' }}>
      <Typography variant="h4" gutterBottom>User Login</Typography>
      <form onSubmit={handleLogin}>
        <TextField
          label="Username"
          fullWidth
          value={username}
          onChange={(e) => setUsername(e.target.value)}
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

export default UserLoginScreen;