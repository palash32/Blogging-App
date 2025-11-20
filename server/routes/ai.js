const express = require('express');
const router = express.Router();
const { queryAgent } = require('../agent/handler');

router.post('/query', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is not set in environment variables');
      return res.status(500).json({ 
        error: 'Server configuration error: GEMINI_API_KEY not set. Please add it to server/.env file.' 
      });
    }

    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const answer = await queryAgent(question);

    res.json({ answer });
  } catch (error) {
    console.error('AI query error:', error);
    console.error('Error details:', error.message);
    console.error('Error type:', error.constructor.name);
    console.error('Stack trace:', error.stack);
    
    const errorMessage = error.message || 'Failed to process AI query. Check server logs for details.';
    res.status(500).json({ 
      error: errorMessage 
    });
  }
});

module.exports = router;
