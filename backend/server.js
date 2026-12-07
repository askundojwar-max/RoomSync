
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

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

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`RoomSync server running on port ${PORT}`);
});
