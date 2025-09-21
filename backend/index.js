const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Google Generative AI
const { GoogleGenerativeAI } = require('@google/generative-ai');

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

// Gemini API route
app.post('/api/gemini', async (req, res) => {
  try {
    const { message } = req.body;
    
    console.log('Received Gemini request:', { message: message?.substring(0, 100) + '...' });
    console.log('GEMINI_API_KEY exists:', !!process.env.GEMINI_API_KEY);
    console.log('GEMINI_API_KEY length:', process.env.GEMINI_API_KEY?.length || 0);
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      console.log('ERROR: GEMINI_API_KEY not found in environment variables');
      return res.status(500).json({ 
        error: 'Gemini API key not configured. Please add GEMINI_API_KEY to your .env file.' 
      });
    }

    console.log('Attempting to call Gemini API...');
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();
    
    console.log('Gemini API call successful');
    res.json({ response: text });
    
  } catch (error) {
    console.error('Error with Gemini API:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      code: error.code
    });
    res.status(500).json({ 
      error: 'Failed to process request with Gemini',
      details: error.message 
    });
  }
});

// TODO: Add your routes for ingredients and recipes here

// === Start Server ===
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});