// server.js
const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 5000;

// Middleware setup
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/SeharSafai', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected successfully');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Report Schema and Model (UPDATED)
const reportSchema = new mongoose.Schema({
  description: String,
  latitude: Number,
  longitude: Number,
  photo: String,
  username: String, // NEW: Field to store the username
  createdAt: { type: Date, default: Date.now },
});
const Report = mongoose.model('Report', reportSchema);

// Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage: storage });

// API to get all reports (admin dashboard)
app.get('/api/reports', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reports' });
  }
});

// API to get reports for a specific user
app.get('/api/user/reports/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const reports = await Report.find({ username }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user reports' });
  }
});

// API to submit a new report
app.post('/api/reports', upload.single('photo'), async (req, res) => {
  const { description, latitude, longitude, username } = req.body;
  const photo = req.file ? req.file.filename : null;

  if (!description || !latitude || !longitude || !photo || !username) {
    return res.status(400).json({ message: 'Missing required fields or photo' });
  }

  const newReport = new Report({
    description,
    latitude,
    longitude,
    photo,
    username,
  });

  try {
    await newReport.save();
    res.status(201).json({ message: 'Report submitted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Error saving report', error });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});