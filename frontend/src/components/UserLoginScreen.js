import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Container, Typography, Paper } from '@mui/material';
import axios from 'axios';

const UserLoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/login', {
        username,
        password,
      });

      if (response.status === 200) {
        onLogin(username);
        navigate('/dashboard');
      } else {
        alert(response.data.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/users/register', {
        username,
        password,
      });

      if (response.status === 201) {
        alert('Registration successful! Please log in.');
        setIsRegistering(false);
      } else {
        alert(response.data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <Container component={Paper} elevation={3} sx={{ padding: '20px', marginTop: '20px', maxWidth: '400px' }}>
      <Typography variant="h4" gutterBottom>
        {isRegistering ? 'User Registration' : 'User Login'}
      </Typography>
      <form onSubmit={isRegistering ? handleRegister : handleLogin}>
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
          {isRegistering ? 'Register' : 'Log In'}
        </Button>
      </form>
      <Button 
        onClick={() => setIsRegistering(!isRegistering)} 
        fullWidth 
        sx={{ mt: 1 }}
      >
        {isRegistering ? 'Already have an account? Log In' : 'New user? Register'}
      </Button>
    </Container>
  );
};

export default UserLoginScreen;
