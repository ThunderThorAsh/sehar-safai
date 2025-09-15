// --- User Dashboard Component ---
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box } from '@mui/material';
import ReportForm from './ReportForm'; // Import the shared ReportForm

const UserDashboard = ({ username }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserReports = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/user/reports/${username}`);
      setReports(response.data);
    } catch (error) {
      console.error('Failed to fetch user reports:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUserReports();
  }, [username]);

  if (loading) {
    return <Typography>Loading your reports...</Typography>;
  }

  return (
    <Container sx={{ marginTop: '20px' }}>
      <Typography variant="h4" gutterBottom>Welcome, {username}!</Typography>
      <ReportForm username={username} onSubmissionSuccess={fetchUserReports} />
      
      <Typography variant="h5" sx={{ marginTop: '40px' }}>Your Complaints</Typography>
      <TableContainer component={Paper} sx={{ marginTop: '20px' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Issue Type</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Photo</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report._id}>
                <TableCell>{report.issueType}</TableCell>
                <TableCell>{report.description}</TableCell>
                <TableCell>{report.latitude}, {report.longitude}</TableCell>
                <TableCell>
                  {report.photo && (
                    <Box
                      component="img"
                      src={`http://localhost:5000/uploads/${report.photo}`}
                      alt="Report"
                      sx={{
                        width: '50px',
                        height: 'auto',
                        cursor: 'pointer',
                        transition: 'transform 0.2s',
                        '&:hover': {
                          transform: 'scale(2.5)',
                          position: 'relative',
                          zIndex: 10,
                        },
                      }}
                    />
                  )}
                </TableCell>
                <TableCell>{new Date(report.createdAt).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};


export default UserDashboard
