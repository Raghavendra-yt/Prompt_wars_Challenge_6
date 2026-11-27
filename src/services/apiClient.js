// AeroGuard AI Unified API Client (Communicates with Express + SQLite3 Backend)

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

/**
 * Fetch community incidents from SQLite3 database
 */
export async function getIncidents(city) {
  try {
    const url = city ? `${API_BASE}/incidents?city=${encodeURIComponent(city)}` : `${API_BASE}/incidents`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.incidents || [];
  } catch (err) {
    console.warn('Backend unavailable, using local incident fallback:', err.message);
    return null; // Signals component to use local fallback
  }
}

/**
 * Report a new incident to SQLite3 database
 */
export async function createIncident(incidentData) {
  try {
    const res = await fetch(`${API_BASE}/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(incidentData)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.incident;
  } catch (err) {
    console.warn('Failed to save incident to backend:', err.message);
    return null;
  }
}

/**
 * Upvote an incident in SQLite3
 */
export async function upvoteIncident(incidentId) {
  try {
    const res = await fetch(`${API_BASE}/incidents/${incidentId}/upvote`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.incident;
  } catch (err) {
    console.warn('Failed to upvote in backend:', err.message);
    return null;
  }
}

/**
 * Fetch collective community stats from SQLite3
 */
export async function getCommunityStats(city) {
  try {
    const url = city ? `${API_BASE}/impact/stats?city=${encodeURIComponent(city)}` : `${API_BASE}/impact/stats`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.stats;
  } catch (err) {
    console.warn('Backend unavailable for impact stats:', err.message);
    return null;
  }
}

/**
 * Record a sustainable pledge in SQLite3
 */
export async function recordPledge(pledgeData) {
  try {
    const res = await fetch(`${API_BASE}/impact/pledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pledgeData)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Failed to record pledge in backend:', err.message);
    return null;
  }
}

/**
 * Record a DIY purifier build in SQLite3
 */
export async function recordPurifierBuild(buildData) {
  try {
    const res = await fetch(`${API_BASE}/impact/purifier`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildData)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Failed to record purifier build in backend:', err.message);
    return null;
  }
}

/**
 * Check backend health & SQLite3 connection
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return { connected: false };
    const data = await res.json();
    return { connected: true, ...data };
  } catch (err) {
    return { connected: false };
  }
}
