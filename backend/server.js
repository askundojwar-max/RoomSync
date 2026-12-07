
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const authRoutes = require('./routes/auth');
const preferenceRoutes = require('./routes/preference'); 
const matchingRoutes = require('./routes/matching');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/preferences', preferenceRoutes);
app.use('/api/matching', matchingRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.send('Welcome to RoomSync Backend!');
});

// Health check API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'RoomSync backend is running successfully!',
    status: 'Healthy'
  });
});
app.get('/api/db-test', async (req, res) => {
  try {
    await prisma.$connect();

    res.json({
      success: true,
      message: 'RoomSync database connected successfully!'
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Database connection failed.'
    });
  }
});
// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`RoomSync server running on port ${PORT}`);
});
