// frontend/src/components/GuestInterface.js
import React from 'react';
import { Container, Typography } from '@mui/material';
import ReportForm from './ReportForm'; // Import the shared ReportForm

const GuestInterface = () => {
  return (
    <Container sx={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>Submit as a Guest</Typography>
      <ReportForm username="guest" />
    </Container>
  );
};

export default GuestInterface;