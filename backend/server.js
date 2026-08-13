const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 2042;

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5176', 'http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
  credentials: true
}));

// Mock user data for testing
const users = [
  {
    id: 1,
    username: 'admin@gmail.com',
    password: '11291092',
    email: 'admin@adhivasindo.com',
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: 2,
    username: 'user1',
    password: 'password123',
    email: 'user1@example.com',
    name: 'Regular User',
    role: 'user'
  }
];

// Generate a mock JWT token
function generateToken(user) {
  return `mock_jwt_token_${user.id}_${Date.now()}`;
}

// Login endpoint
app.post('/employees/login', (req, res) => {
  const { username, password } = req.body;

  console.log(`Login attempt: ${username}`);

  // Find user
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ 
      error: 'invalid credentials',
      message: 'Username or password is incorrect'
    });
  }

  // Generate token
  const token = generateToken(user);

  // Return success response
  res.json({
    success: true,
    token: token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role
    },
    employee: {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    port: PORT 
  });
});

// Handle preflight requests
app.options('*', (req, res) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin);
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.sendStatus(200);
});

// Start server
app.listen(PORT, () => {
  console.log(`ðŸš€ POSKU Backend Server running on port ${PORT}`);
  console.log(`ðŸ“ API Base URL: http://localhost:${PORT}`);
  console.log(`ðŸ” Test Login: admingmail.com / 11291092`);
  console.log(`ðŸ’¡ CORS enabled for development ports: 5173-5176`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('ðŸ›‘ SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('ðŸ›‘ SIGINT received, shutting down gracefully');
  process.exit(0);
});
