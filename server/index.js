// Express Backend Server with SQLite3 Database for AeroGuard AI
import express from 'express';
import cors from 'cors';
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

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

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

// System Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'AeroGuard AI Backend API',
    database: 'SQLite3 (aeroguard.db)',
    version: '1.0.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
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
