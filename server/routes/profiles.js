// Routes for Household Personas & Custom Family Profiles
import express from 'express';
import { queryAll, queryGet, queryRun } from '../db.js';

export const profilesRouter = express.Router();

// GET /api/profiles - list profiles
profilesRouter.get('/', async (req, res) => {
  try {
    const rows = await queryAll('SELECT * FROM household_profiles ORDER BY updated_at DESC');
    const profiles = rows.map(r => ({
      id: r.id,
      name: r.name,
      city: r.city,
      housingType: r.housing_type,
      heatingCooking: r.heating_cooking,
      householdMembers: JSON.parse(r.members_json || '[]'),
      currentRoutine: JSON.parse(r.routine_json || '[]')
    }));
    res.json({ success: true, profiles });
  } catch (err) {
    console.error('Error fetching profiles:', err);
    res.status(500).json({ success: false, error: 'Database query failed' });
  }
});

// POST /api/profiles - save/update custom profile
profilesRouter.post('/', async (req, res) => {
  try {
    const { id, name, city, housingType, heatingCooking, householdMembers, currentRoutine } = req.body;
    if (!name) return res.status(400).json({ success: false, error: 'Profile name is required' });

    const profileId = id || `custom_${Date.now()}`;
    await queryRun(`
      INSERT INTO household_profiles (id, name, city, housing_type, heating_cooking, members_json, routine_json, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        city = excluded.city,
        housing_type = excluded.housing_type,
        heating_cooking = excluded.heating_cooking,
        members_json = excluded.members_json,
        routine_json = excluded.routine_json,
        updated_at = CURRENT_TIMESTAMP
    `, [
      profileId,
      name,
      city || 'New Delhi',
      housingType || 'Apartment',
      heatingCooking || 'Standard',
      JSON.stringify(householdMembers || []),
      JSON.stringify(currentRoutine || [])
    ]);

    res.status(201).json({ success: true, profileId });
  } catch (err) {
    console.error('Error saving profile:', err);
    res.status(500).json({ success: false, error: 'Failed to save profile' });
  }
});
