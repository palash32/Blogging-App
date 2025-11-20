# Mini Blogging Platform

A full-stack blog platform with AI chatbot integration, built with React, Node.js, Express, and SQLite.

## Features

- 🔐 User authentication (JWT-based)
- ✍️ Create, view, edit, and delete blog posts
- 👤 Author-only editing and deletion
- 🤖 AI chatbot assistant (Google Gemini API)
- 📱 Responsive design with TailwindCSS

## Tech Stack

### Frontend
- React 18 + Vite
- TailwindCSS
- Zustand (state management)
- React Router v6

### Backend
- Node.js + Express
- SQLite (better-sqlite3)
- JWT authentication
- Google Gemini API

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/palash32/Mini-Blogging-App.git
cd Mini-Blogging-App
```

2. Install backend dependencies:
```bash
cd server
npm install
```

3. Install frontend dependencies:
```bash
cd ../client
npm install
```

4. Set up environment variables:

Create `server/.env`:
```env
PORT=3001
JWT_SECRET=your-secret-key-here-change-in-production
GEMINI_API_KEY=your-gemini-api-key-here
DB_PATH=./data/database.db
CLIENT_URL=http://localhost:5173
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:3001/api
```

5. Start the backend server:
```bash
cd server
npm run dev
```

6. Start the frontend (in a new terminal):
```bash
cd client
npm run dev
```

7. Open your browser:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Blogs
- `GET /api/blogs` - Get all blogs (public)
- `GET /api/blogs/:id` - Get single blog (public)
- `POST /api/blogs` - Create blog (protected)
- `PUT /api/blogs/:id` - Update blog (protected, author only)
- `DELETE /api/blogs/:id` - Delete blog (protected, author only)

### AI Agent
- `POST /api/ai/query` - Query AI chatbot

## Project Structure

```
Mini-Blogging-App/
├── client/              # Frontend React app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom hooks
│   │   └── store/       # Zustand stores
│   └── package.json
├── server/              # Backend Express app
│   ├── routes/          # API routes
│   ├── db/              # Database setup and queries
│   ├── middleware/      # Express middleware
│   ├── agent/           # AI agent logic
│   └── package.json
├── ai-context/          # AI knowledge base and patterns
└── README.md
```

## Environment Variables

### Server (.env)
- `PORT` - Server port (default: 3001)
- `JWT_SECRET` - Secret key for JWT tokens
- `GEMINI_API_KEY` - Google Gemini API key
- `DB_PATH` - Path to SQLite database
- `CLIENT_URL` - Frontend URL for CORS

### Client (.env)
- `VITE_API_URL` - Backend API URL

## License

ISC

