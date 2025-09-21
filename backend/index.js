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

// === Helper Functions ===
function formatResponse(text) {
  // Split by common patterns and add proper line breaks
  let formatted = text
    // Add line breaks after periods that are followed by capital letters (new sentences)
    .replace(/\. ([A-Z])/g, '.\n\n$1')
    // Add line breaks before numbered lists
    .replace(/(\d+\.)/g, '\n$1')
    // Add line breaks before bullet points
    .replace(/^(\s*[-•])\s/gm, '\n$1 ')
    // Add line breaks before "INGREDIENTS:" and "STEPS:"
    .replace(/(INGREDIENTS:|STEPS:|DIRECTIONS:|METHOD:)/g, '\n\n$1')
    // Add line breaks after colons in headers
    .replace(/(INGREDIENTS:|STEPS:|DIRECTIONS:|METHOD:)/g, '$1\n')
    // Clean up multiple consecutive line breaks
    .replace(/\n{3,}/g, '\n\n')
    // Trim whitespace
    .trim();
  
  return formatted;
}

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
    
    // Create a comprehensive system prompt
    const systemPrompt = `You are Pantry Pal, a helpful personal chef AI assistant. Your role is to help users make the most of their pantry ingredients by providing cooking advice, recipe suggestions, and meal planning tips.

IMPORTANT FORMATTING RULES:
- Do NOT use **bold** or *italic* formatting as the website does not support it
- When providing recipes, always separate ingredients and steps clearly
- List ingredients first, then provide numbered steps (1. 2. 3. etc.)
- Use simple, clear formatting that works in plain text
- Be encouraging and helpful in your responses

EXAMPLE FORMAT:
INGREDIENTS:
- 2 cups flour
- 1 cup milk
- 2 eggs

STEPS:
1. Mix the flour and eggs in a bowl
2. Gradually add milk while stirring
3. Cook on medium heat for 5 minutes

Always be friendly, practical, and focus on helping users create delicious meals with what they have available.`;

    // Combine system prompt with user message
    const fullMessage = systemPrompt + "\n\nUser's pantry and question:\n" + message;
    
    const result = await model.generateContent(fullMessage);
    const response = await result.response;
    const text = response.text();
    
    // Format the response for better readability
    const formattedText = formatResponse(text);
    
    console.log('Gemini API call successful');
    res.json({ response: formattedText });
    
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