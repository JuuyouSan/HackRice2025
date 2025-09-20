const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5001; // Use port from environment or 5001

// === Middleware ===
// Enable CORS for all routes, allowing your React frontend to make requests
app.use(cors());
// Allow the server to parse JSON in request bodies
app.use(express.json());

// === Routes ===
// A simple test route to make sure the server is working
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// TODO: Add your routes for ingredients and recipes here

// === Start Server ===
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});