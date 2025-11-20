require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

require('./db/init');

const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blogs');
const aiRoutes = require('./routes/ai');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    message: 'Mini Blogging Platform API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      auth: {
        signup: 'POST /api/auth/signup',
        login: 'POST /api/auth/login'
      },
      blogs: {
        getAll: 'GET /api/blogs',
        create: 'POST /api/blogs (protected)'
      },
      ai: {
        query: 'POST /api/ai/query'
      }
    },
    note: 'This is the API server. The frontend runs on http://localhost:5173'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

if (!process.env.JWT_SECRET) {
  console.error('ERROR: JWT_SECRET is not set in .env file');
  console.error('Please create a server/.env file with:');
  console.error('JWT_SECRET=your-secret-key-here-change-in-production');
  process.exit(1);
}

if (!process.env.GEMINI_API_KEY) {
  console.warn('WARNING: GEMINI_API_KEY is not set in .env file');
  console.warn('AI chat features will not work without this key.');
  console.warn('Get your free API key from: https://ai.google.dev/');
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`CORS enabled for: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
  if (process.env.GEMINI_API_KEY) {
    console.log('✓ Gemini API key configured - AI chat enabled');
  } else {
    console.log('⚠ Gemini API key not configured - AI chat disabled');
  }
});
