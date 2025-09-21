# Gemini API Setup Guide

## 1. Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## 2. Install Required Package

Run this command in your backend directory:

```bash
cd backend
npm install @google/generative-ai
```

## 3. Configure Environment Variables

Create a `.env` file in your backend directory (if it doesn't exist) and add:

```env
GEMINI_API_KEY=your_api_key_here
PORT=5001
```

Replace `your_api_key_here` with the API key you copied from step 1.

## 4. Enable Gemini Integration

Once you have the API key set up, uncomment the Gemini code in `backend/index.js`:

1. Uncomment the import line:
   ```javascript
   const { GoogleGenerativeAI } = require('@google/generative-ai');
   ```

2. Uncomment the Gemini API code in the `/api/gemini` route (lines 33-42)

3. Comment out or remove the temporary mock response (lines 44-47)

## 5. Start Your Servers

Make sure both servers are running:

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run dev
```

## 6. Test the Integration

1. Open your app in the browser
2. Add some items to your pantry
3. Try asking the AI assistant questions like:
   - "What can I cook with my current ingredients?"
   - "Suggest a recipe using chicken and rice"
   - "How can I use these vegetables?"

## Features

The Gemini AI assistant will:
- ✅ See all your current pantry items
- ✅ Provide recipe suggestions based on your ingredients
- ✅ Help with meal planning
- ✅ Answer cooking questions
- ✅ Give nutritional advice
- ✅ Suggest ingredient substitutions

## Troubleshooting

- **API Key Issues**: Make sure your API key is correctly set in the `.env` file
- **CORS Errors**: The backend is configured to allow requests from your frontend
- **Package Issues**: Make sure you've installed `@google/generative-ai` in the backend
- **Server Issues**: Ensure both frontend (port 5173) and backend (port 5001) are running
