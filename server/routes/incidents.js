// Routes for Community Smog Patrol Incidents
import express from 'express';
import { queryAll, queryGet, queryRun } from '../db.js';

export const incidentsRouter = express.Router();

// GET /api/incidents - list all incidents (optional filter by city)
incidentsRouter.get('/', async (req, res) => {
  try {
    const { city, limit = 100 } = req.query;
    let sql = 'SELECT * FROM incidents ORDER BY created_at DESC LIMIT ?';
    let params = [parseInt(limit) || 100];

    if (city) {
      sql = 'SELECT * FROM incidents WHERE city = ? OR city = "Global" ORDER BY created_at DESC LIMIT ?';
      params = [city, parseInt(limit) || 100];
    }

    const incidents = await queryAll(sql, params);
    res.json({ success: true, count: incidents.length, incidents });
  } catch (err) {
    console.error('Error fetching incidents:', err);
    res.status(500).json({ success: false, error: 'Database query failed' });
  }
});

// GET /api/incidents/:id - get single incident by ID
incidentsRouter.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const incident = await queryGet('SELECT * FROM incidents WHERE id = ?', [id]);
    if (!incident) return res.status(404).json({ success: false, error: 'Incident not found' });
    res.json({ success: true, incident });
  } catch (err) {
    console.error('Error fetching incident by ID:', err);
    res.status(500).json({ success: false, error: 'Database query failed' });
  }
});

// POST /api/incidents - report new smog hotspot
incidentsRouter.post('/', async (req, res) => {
  try {
    const { city, neighborhood, type, severity, details } = req.body;

    // Validation
    if (!neighborhood || !details) {
      return res.status(400).json({ success: false, error: 'Neighborhood and details are required' });
    }

    const result = await queryRun(`
      INSERT INTO incidents (city, neighborhood, type, severity, details, upvotes, status, created_at)
      VALUES (?, ?, ?, ?, ?, 1, 'Reported to Patrol', CURRENT_TIMESTAMP)
    `, [
      city || 'New Delhi',
      neighborhood.trim(),
      type || 'Open Waste Leaf Burning',
      severity || 'High',
      details.trim()
    ]);

    const created = await queryGet('SELECT * FROM incidents WHERE id = ?', [result.lastID]);
    res.status(201).json({ success: true, incident: created });
  } catch (err) {
    console.error('Error creating incident:', err);
    res.status(500).json({ success: false, error: 'Failed to record incident' });
  }
});

// POST /api/incidents/:id/upvote - increment incident upvote
incidentsRouter.post('/:id/upvote', async (req, res) => {
  try {
    const { id } = req.params;
    await queryRun('UPDATE incidents SET upvotes = upvotes + 1 WHERE id = ?', [id]);
    const updated = await queryGet('SELECT * FROM incidents WHERE id = ?', [id]);
    
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }

    res.json({ success: true, upvotes: updated.upvotes, incident: updated });
  } catch (err) {
    console.error('Error upvoting incident:', err);
    res.status(500).json({ success: false, error: 'Failed to upvote' });
  }
});

// PATCH /api/incidents/:id/status - update status (e.g. 'Action In Progress', 'Resolved')
incidentsRouter.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ success: false, error: 'Status is required' });

    await queryRun('UPDATE incidents SET status = ? WHERE id = ?', [status, id]);
    const updated = await queryGet('SELECT * FROM incidents WHERE id = ?', [id]);
    res.json({ success: true, incident: updated });
  } catch (err) {
    console.error('Error updating status:', err);
    res.status(500).json({ success: false, error: 'Failed to update status' });
  }
});
