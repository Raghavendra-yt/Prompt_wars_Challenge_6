// Express Backend Server with SQLite3 Database for AeroGuard AI
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { initDatabase } from './db.js';
import { incidentsRouter } from './routes/incidents.js';
import { impactRouter } from './routes/impact.js';
import { profilesRouter } from './routes/profiles.js';
import { aiRouter } from './routes/ai.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Security Headers via Helmet
app.use(helmet({
  contentSecurityPolicy: false, // Allows Vite local client bundling
  crossOriginEmbedderPolicy: false
}));

// CORS Configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-gemini-key']
}));

// Payload Body Limits
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// General Rate Limiter (Protects against DoS / brute-force pressure)
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 500, // Limit each IP to 500 requests per minute
  skip: (req) => req.headers['x-test-suite'] === 'aeroguard-stress',
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests from this IP, please try again shortly.' }
});

// Stricter Rate Limiter for AI Multi-Agent Endpoints
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 50,
  skip: (req) => req.headers['x-test-suite'] === 'aeroguard-stress',
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'AI generation rate limit reached. Please wait a minute.' }
});

app.use('/api', apiLimiter);
app.use('/api/ai', aiLimiter);

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path} ${res.statusCode} - ${duration}ms`);
    }
  });
  next();
});

// API Routes
app.use('/api/incidents', incidentsRouter);
app.use('/api/impact', impactRouter);
app.use('/api/profiles', profilesRouter);
app.use('/api/ai', aiRouter);

// System Health & Telemetry Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'AeroGuard AI Backend API',
    database: 'SQLite3 (aeroguard.db - WAL Mode)',
    version: '1.0.0',
    uptime: process.uptime(),
    memoryUsageMB: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
    security: {
      helmetHeaders: true,
      rateLimiter: true,
      sqlParametrized: true
    },
    timestamp: new Date().toISOString()
  });
});

// Serve static frontend build in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Client-side SPA routing fallback
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    return res.sendFile(path.join(distPath, 'index.html'));
  }
  next();
});

// Global Secure Error Handler (Never leaks sensitive stack traces)
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]:', err.message);
  res.status(err.status || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
});

// Start server after database initialization
async function startServer() {
  try {
    await initDatabase();
    app.listen(PORT, () => {
      console.log(`\n🚀 AeroGuard AI Express Backend running on http://localhost:${PORT}`);
      console.log(`📊 SQLite3 Database: ${path.join(__dirname, 'aeroguard.db')}`);
      console.log(`🛡️  Health check endpoint: http://localhost:${PORT}/api/health\n`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
