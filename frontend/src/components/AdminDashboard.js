// frontend/src/components/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Container, Typography, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup,useMap  } from 'react-leaflet';
import MapController from './MapController'; // Import MapController
import 'leaflet/dist/leaflet.css';
// Re-declare Leaflet icon fix as it's needed where MapContainer is used
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// Admin Dashboard Component
const AdminDashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null); // New state to hold the location from the table

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/reports');
        setReports(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch reports:', error);
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  // Function to be called from the table
  const handleLocationClick = (lat, lng) => {
    setSelectedLocation([lat, lng]);
  };

  if (loading) {
    return (
      <Container style={{ textAlign: 'center', marginTop: '50px' }}>
        <CircularProgress />
        <Typography>Loading dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Container>
       <Typography variant="h3" gutterBottom>Admin Dashboard</Typography>
      <div style={{display:"flex"}}>
      <div style={{ height: '520px', width: '100%' }}>
        <MapContainer center={[24.3176, 83.9739]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {reports.map((report) => (
            <Marker key={report._id} position={[report.latitude, report.longitude]}>
              <Popup>
                <strong>Issue:</strong> {report.issueType}
                <br />
                <strong>Description:</strong> {report.description}
                {report.photo && <img src={`http://localhost:5000/uploads/${report.photo}`} alt="Report" style={{ width: '100px', height: 'auto', marginTop: '5px' }} />}
              </Popup>
            </Marker>
          ))}
          <MapController position={selectedLocation} /> {/* Pass the state to the controller */}
        </MapContainer>
      </div>

      <TableContainer component={Paper} sx={{borderRadius:'0',boxShadow:'0',border:'1px solid grey'}}>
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
                 <TableCell>
                  <Button
                    onClick={() => handleLocationClick(report.latitude, report.longitude)}
                    size="small"
                    sx={{ textTransform: 'none' }}
                  >
                    {report.latitude}, {report.longitude}
                  </Button>
                </TableCell>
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
                        transition: 'transform 0.9s', 
                        '&:hover': {
                          transform: 'scale(6)', 
                          position: 'absolute',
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
      </div>
    </Container>
  );
};

export default AdminDashboard;
