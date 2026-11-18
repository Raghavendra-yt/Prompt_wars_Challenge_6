// Comprehensive Automated Engine Test Suite for AeroGuard AI

import { searchCities, fetchAirQuality } from '../src/services/airQualityApi.js';
import { generateAeroPlan } from '../src/services/geminiApi.js';
import { 
  calculateCigaretteEquivalent, 
  calculateAlveolarDeposition, 
  calculateRoomFiltration, 
  calculateRoutineShiftSavings 
} from '../src/services/impactEngine.js';
import { FEATURED_CITIES } from '../src/data/cities.js';
import { DEFAULT_PROFILES } from '../src/data/defaultProfiles.js';
import { INDOOR_HACKS, SUSTAINABLE_ALTERNATIVES } from '../src/data/indoorHacks.js';

async function runTests() {
  console.log('🚀 Starting AeroGuard AI Automated Test Suite...\n');
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Data Integrity Checks
  console.log('1. Testing Data Catalogs:');
  assert(FEATURED_CITIES.length >= 8, `Featured cities catalog populated (${FEATURED_CITIES.length} cities)`);
  assert(DEFAULT_PROFILES.length >= 3, `Household personas populated (${DEFAULT_PROFILES.length} profiles)`);
  assert(INDOOR_HACKS.length >= 5, `Indoor IAQ hacks populated (${INDOOR_HACKS.length} hacks)`);
  assert(SUSTAINABLE_ALTERNATIVES.length >= 5, `Sustainable alternatives catalog populated (${SUSTAINABLE_ALTERNATIVES.length} alternatives)`);

  // 2. Impact Engine Science Calculations
  console.log('\n2. Testing Scientific Impact Engine:');
  // Cigarette equivalents
  const cigs = calculateCigaretteEquivalent(220, 24);
  assert(cigs === 10, `Cigarette equivalent for 220 µg/m³ PM2.5 over 24h is 10 cigs (got: ${cigs})`);

  // Alveolar Deposition
  const deposition = calculateAlveolarDeposition(150, 60, true);
  assert(deposition > 0, `Alveolar PM2.5 deposition computed during exercise (${deposition} µg)`);

  // Room Filtration (CADR & ACH)
  const roomFit = calculateRoomFiltration(300, 9, 350, 0.85);
  assert(roomFit.ach >= 4.0, `ACH target reached for 300 sq ft room (${roomFit.ach} ACH, status: ${roomFit.rating})`);
  assert(roomFit.effectiveCadr === Math.round(350 * 0.85), `CADR matches formula (${roomFit.effectiveCadr} CFM)`);

  // Routine Shift Savings
  const savings = calculateRoutineShiftSavings([
    { actionType: 'transit_shift' },
    { actionType: 'timing_shift' },
    { actionType: 'avoid_open_burning' }
  ]);
  assert(savings.co2SavedKg > 10, `CO2 savings computed properly (${savings.co2SavedKg} kg)`);
  assert(savings.pm25PreventedGrams > 100, `Toxic PM2.5 prevented (${savings.pm25PreventedGrams} g)`);

  // 3. Live Atmospheric Telemetry API
  console.log('\n3. Testing Open-Meteo Air Quality Telemetry Integration:');
  try {
    const airData = await fetchAirQuality(28.6139, 77.2090); // New Delhi
    assert(airData && typeof airData.usAqi === 'number', `Live air quality fetched for New Delhi (US AQI: ${airData.usAqi})`);
    assert(airData.pm25 >= 0, `PM2.5 concentration received (${airData.pm25} µg/m³)`);
    assert(airData.hourly && airData.hourly.length > 0, `24-hour diurnal points generated (${airData.hourly.length} hourly points)`);
  } catch (err) {
    assert(false, `Air quality fetch failed: ${err.message}`);
  }

  // 4. Geocoding API
  console.log('\n4. Testing Open-Meteo Geocoding Search:');
  try {
    const searchRes = await searchCities('Lahore');
    assert(searchRes.length > 0, `Geocoding resolved "Lahore" (${searchRes[0]?.region})`);
  } catch (err) {
    assert(false, `Geocoding failed: ${err.message}`);
  }

  // 5. GenAI Plan Generation Engine (Fallback & Synthesis)
  console.log('\n5. Testing GenAI Plan Generation & Structured Schema:');
  try {
    const plan = await generateAeroPlan({
      profile: DEFAULT_PROFILES[0],
      airData: { usAqi: 350, pm25: 220, pm10: 290, no2: 55 },
      customNotes: 'Infant in home, asthma'
    });
    assert(plan && plan.executiveSummary, `Executive summary generated`);
    assert(plan.recommendedCleanWindow, `Clean air window calculated: ${plan.recommendedCleanWindow}`);
    assert(plan.reconstructedRoutine.length > 0, `Reconstructed routine items generated (${plan.reconstructedRoutine.length} items)`);
    assert(plan.quantifiedImpact.pm25DoseReducedUg > 0, `Quantified PM2.5 dose reduction computed (${plan.quantifiedImpact.pm25DoseReducedUg} µg)`);
    assert(plan.quantifiedImpact.cigarettesEquivAvoided > 0, `Cigarette equivalents avoided computed (${plan.quantifiedImpact.cigarettesEquivAvoided} cigs)`);
  } catch (err) {
    assert(false, `Plan generation failed: ${err.message}`);
  }

  console.log(`\n========================================`);
  console.log(`RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log(`========================================\n`);

  if (failed > 0) process.exit(1);
}

runTests();
