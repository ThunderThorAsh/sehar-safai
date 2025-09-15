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
mongoose.connect('mongodb+srv://officialnitishmaurya_db_user:PHrhLwM7xnIz5Sq6@mycluster.fssv36c.mongodb.net/sehar-safai', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected successfully');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// User Schema and Model (NEW)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model('User', userSchema);

// Report Schema and Model (UPDATED)
const reportSchema = new mongoose.Schema({
  issueType: String, // NEW: Field to store the issue type
  description: String,
  latitude: Number,
  longitude: Number,
  photo: String,
  username: String, 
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

// API to register a new user
app.post('/api/users/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      console.error('Registration Error: Missing username or password in request body');
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      console.error(`Registration Error: User with username "${username}" already exists`);
      return res.status(409).json({ message: 'User already exists' });
    }

    const newUser = new User({ username, password });
    await newUser.save();
    console.log(`User "${username}" registered successfully.`);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error during user registration:', error);
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
});

// API to login a user
app.post('/api/users/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      console.error('Login Error: Missing username or password in request body');
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username, password });
    if (!user) {
      console.error('Login Error: Invalid username or password provided');
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    console.log(`User "${username}" logged in successfully.`);
    res.status(200).json({ message: 'Login successful' });
  } catch (error) {
    console.error('Error during user login:', error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
});

// API to get all reports (admin dashboard)
app.get('/api/reports', async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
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
    console.error('Error fetching user reports:', error);
    res.status(500).json({ message: 'Error fetching user reports' });
  }
});

// API to submit a new report
app.post('/api/reports', upload.single('photo'), async (req, res) => {
  const { issueType, description, latitude, longitude, username } = req.body;
  const photo = req.file ? req.file.filename : null;

  if (!issueType || !description || !latitude || !longitude || !photo || !username) {
    return res.status(400).json({ message: 'Missing required fields or photo' });
  }

  const newReport = new Report({
    issueType, 
    description,
    latitude,
    longitude,
    photo,
    username,
  });

  try {
    await newReport.save();
    console.log(`New report submitted by "${username}" for issue type "${issueType}".`);
    res.status(201).json({ message: 'Report submitted successfully' });
  } catch (error) {
    console.error('Error submitting report:', error);
    res.status(400).json({ message: 'Error saving report', error });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
