// --- Mobile Report Submission Form Component ---
import React, { useState } from 'react';
import axios from 'axios';
import { 
  Button,TextField, Container, Typography, Paper, Alert, FormControl, InputLabel, Select,  MenuItem 
} from '@mui/material';

const ReportForm = ({ username, onSubmissionSuccess }) => {
  const [issueType, setIssueType] = useState(''); // New state for issue type
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [status, setStatus] = useState('');

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setStatus('Location captured successfully!');
        },
        () => {
          setStatus('Unable to retrieve your location.');
        }
      );
    } else {
      setStatus('Geolocation is not supported by your browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!issueType || !description || !photo || !location.lat || !location.lng) {
      setStatus('Please select an issue type, fill all fields, and get your location.');
      return;
    }
    setStatus('Submitting...');
    const formData = new FormData();
    formData.append('issueType', issueType); // Append the new issue type
    formData.append('description', description);
    formData.append('photo', photo);
    formData.append('latitude', location.lat);
    formData.append('longitude', location.lng);
    formData.append('username', username || 'guest'); // Use username from props or 'guest'

    try {
      await axios.post('http://localhost:5000/api/reports', formData);
      setStatus('Report submitted successfully! Thank you.');
      setIssueType(''); // Reset the issue type state
      setDescription('');
      setPhoto(null);
      setLocation({ lat: null, lng: null });
      if (onSubmissionSuccess) {
        onSubmissionSuccess();
      }
    } catch (error) {
      setStatus('Submission failed. Please try again.');
      console.error('Submission failed:', error.response ? error.response.data : error.message);
    }
  };

  return (
    <Container component={Paper} elevation={3} sx={{ padding: '20px', marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>Submit a New Report</Typography>
      <form onSubmit={handleSubmit}>
        <FormControl fullWidth margin="normal" required>
          <InputLabel>Issue Type</InputLabel>
          <Select
            value={issueType}
            label="Issue Type"
            onChange={(e) => setIssueType(e.target.value)}
          >
            <MenuItem value="Pothole">Pothole</MenuItem>
            <MenuItem value="Streetlight Out">Streetlight Out</MenuItem>
            <MenuItem value="Streetlight Out">Dustbin Overflow</MenuItem>
            <MenuItem value="Streetlight Out">River Clean</MenuItem>
            <MenuItem value="Others">Others</MenuItem>
          </Select>
        </FormControl>
        <TextField
          label="Describe the issue"
          multiline
          rows={4}
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          margin="normal"
          required
        />
        <input type="file" onChange={(e) => setPhoto(e.target.files[0])} style={{ marginTop: '10px' }} required />
        <Button variant="outlined" onClick={getLocation} sx={{ marginTop: '10px', marginLeft: '10px' }}>
          Get My Location
        </Button>
        {location.lat && <Typography variant="body2" sx={{ marginTop: '10px' }}>Location: {location.lat}, {location.lng}</Typography>}
        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ marginTop: '20px' }}>
          Submit Report
        </Button>
        {status && <Alert severity={status.includes('success') ? 'success' : 'error'} sx={{ marginTop: '20px' }}>{status}</Alert>}
      </form>
    </Container>
  );
};

export default ReportForm;
