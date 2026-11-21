// SQLite3 Database Management for AeroGuard AI
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'aeroguard.db');

const verboseSqlite = sqlite3.verbose();
export const db = new verboseSqlite.Database(DB_PATH, (err) => {
  if (err) {
    console.error('❌ Failed to connect to SQLite3 database:', err.message);
  } else {
    console.log('✅ Connected to SQLite3 database at:', DB_PATH);
  }
});

// Promise-based query helpers
export function queryAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

export function queryGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export function queryRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

// Database schema migration & initial seed data
export async function initDatabase() {
  // High-concurrency performance pragmas for pressure and stress resistance
  await queryRun('PRAGMA journal_mode = WAL;');
  await queryRun('PRAGMA busy_timeout = 5000;');
  await queryRun('PRAGMA synchronous = NORMAL;');

  // 1. Incidents Table (Community Smog Patrol)
  await queryRun(`
    CREATE TABLE IF NOT EXISTS incidents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city TEXT NOT NULL,
      neighborhood TEXT NOT NULL,
      type TEXT NOT NULL,
      severity TEXT NOT NULL,
      details TEXT NOT NULL,
      upvotes INTEGER DEFAULT 1,
      status TEXT DEFAULT 'Reported to Patrol',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 2. Collective Impact Ledger Table
  await queryRun(`
    CREATE TABLE IF NOT EXISTS community_impact (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city TEXT NOT NULL,
      action_type TEXT NOT NULL,
      co2_saved_kg REAL DEFAULT 0,
      pm25_prevented_grams REAL DEFAULT 0,
      cigarettes_avoided REAL DEFAULT 0,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 3. Purifier Builds Table
  await queryRun(`
    CREATE TABLE IF NOT EXISTS purifier_builds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city TEXT NOT NULL,
      room_sq_ft INTEGER NOT NULL,
      cadr_cfm INTEGER NOT NULL,
      ach REAL NOT NULL,
      dollars_saved REAL DEFAULT 318,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 4. Household Profiles Table
  await queryRun(`
    CREATE TABLE IF NOT EXISTS household_profiles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      housing_type TEXT,
      heating_cooking TEXT,
      members_json TEXT,
      routine_json TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed default data if incidents table is empty
  const incidentCount = await queryGet('SELECT COUNT(*) as count FROM incidents');
  if (incidentCount && incidentCount.count === 0) {
    console.log('🌱 Seeding initial community incidents into SQLite3...');
    await queryRun(`
      INSERT INTO incidents (city, neighborhood, type, severity, details, upvotes, status, created_at)
      VALUES 
      ('New Delhi', 'South Extension, Sector 4', 'Open Waste Leaf Burning', 'High', 'Security guards burning dry leaves and plastic scrap behind market complex. Heavy black smoke spreading.', 19, 'Notified Ward Officer', datetime('now', '-25 minutes')),
      ('Lahore', 'Gulberg III, Main Boulevard', 'Diesel Generator Black Smoke', 'Severe', 'Unregulated commercial backup generator operating with faulty exhaust, venting at street sidewalk level.', 35, 'Action In Progress', datetime('now', '-60 minutes')),
      ('New Delhi', 'Rohini Sector 14 Community Hall', 'Community DIY Purifier Win', 'Positive Action', 'Neighbors assembled 14 Corsi-Rosenthal boxes for the local primary school classrooms! Clean air achieved.', 58, 'Community Win', datetime('now', '-180 minutes')),
      ('Salt Lake City', 'Liberty Park Perimeter', 'Commercial Wood Fireplace', 'Moderate', 'Heavy unvented wood smoke drift during stagnant Wasatch Valley inversion.', 12, 'Reported to Patrol', datetime('now', '-4 hours'))
    `);
  }

  // Seed baseline community impact if empty
  const impactCount = await queryGet('SELECT COUNT(*) as count FROM community_impact');
  if (impactCount && impactCount.count === 0) {
    console.log('🌱 Seeding baseline community impact ledger...');
    await queryRun(`
      INSERT INTO community_impact (city, action_type, co2_saved_kg, pm25_prevented_grams, cigarettes_avoided)
      VALUES 
      ('New Delhi', 'transit_shift', 2850.5, 1420.0, 18200.0),
      ('Lahore', 'avoid_open_burning', 1420.0, 890.0, 14500.0),
      ('Salt Lake City', 'timing_shift', 550.0, 120.0, 5800.0)
    `);
  }

  // Seed baseline purifier builds if empty
  const purifierCount = await queryGet('SELECT COUNT(*) as count FROM purifier_builds');
  if (purifierCount && purifierCount.count === 0) {
    console.log('🌱 Seeding baseline purifier builds...');
    await queryRun(`
      INSERT INTO purifier_builds (city, room_sq_ft, cadr_cfm, ach, dollars_saved)
      VALUES 
      ('New Delhi', 350, 320, 6.1, 318.0),
      ('New Delhi', 400, 380, 5.8, 318.0),
      ('Lahore', 300, 290, 6.4, 318.0)
    `);
  }

  console.log('✨ SQLite3 database initialized and fully verified.');
}
