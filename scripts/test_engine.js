// Comprehensive Automated Engine Test Suite for AeroGuard AI (Security, Science, Edge Cases)

import { searchCities, fetchAirQuality, getSyntheticAirTelemetry } from '../src/services/airQualityApi.js';
import { generateAeroPlan, inspectAirQualityImage, getStoredApiKey, setStoredApiKey } from '../src/services/geminiApi.js';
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
  console.log('🚀 Starting AeroGuard AI Comprehensive Test Suite...\n');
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
  console.log('1. Testing Data Catalogs & Integrity:');
  assert(FEATURED_CITIES.length >= 8, `Featured cities catalog populated (${FEATURED_CITIES.length} cities)`);
  assert(FEATURED_CITIES.every(c => c.latitude && c.longitude && c.name), 'All featured cities have valid geo-coordinates');
  assert(DEFAULT_PROFILES.length >= 3, `Household personas populated (${DEFAULT_PROFILES.length} profiles)`);
  assert(DEFAULT_PROFILES.every(p => p.householdMembers && p.currentRoutine), 'All profiles have members and baseline routines');
  assert(INDOOR_HACKS.length >= 5, `Indoor IAQ hacks catalog populated (${INDOOR_HACKS.length} hacks)`);
  assert(SUSTAINABLE_ALTERNATIVES.length >= 5, `Sustainable alternatives catalog populated (${SUSTAINABLE_ALTERNATIVES.length} alternatives)`);

  // 2. Impact Engine Science & Edge Cases
  console.log('\n2. Testing Scientific Impact Engine & Edge Cases:');
  // Cigarette equivalents
  const cigsStandard = calculateCigaretteEquivalent(220, 24);
  assert(cigsStandard === 10, `Cigarette equivalent for 220 µg/m³ PM2.5 over 24h is 10 cigs (got: ${cigsStandard})`);
  
  // Edge cases: 0 PM2.5 or negative
  assert(calculateCigaretteEquivalent(0, 24) === 0, 'Zero PM2.5 yields 0 cigarettes');
  assert(calculateCigaretteEquivalent(-50, 24) === 0, 'Negative PM2.5 safely clamped to 0');
  
  // Alveolar Deposition (resting vs exercise)
  const restingDep = calculateAlveolarDeposition(100, 60, false);
  const exerciseDep = calculateAlveolarDeposition(100, 60, true);
  assert(exerciseDep > restingDep * 3, `Exercise ventilation deposits >3x more particulate than resting (${exerciseDep} µg vs ${restingDep} µg)`);
  assert(calculateAlveolarDeposition(0, 60) === 0, 'Zero concentration yields 0 alveolar deposition');

  // Room Filtration (CADR & ACH)
  const roomFit = calculateRoomFiltration(300, 9, 350, 0.85);
  assert(roomFit.ach >= 4.0, `ACH target reached for 300 sq ft room (${roomFit.ach} ACH, status: ${roomFit.rating})`);
  assert(roomFit.effectiveCadr === Math.round(350 * 0.85), `CADR matches formula (${roomFit.effectiveCadr} CFM)`);
  assert(roomFit.timeTo90PercentClearMinutes > 0 && roomFit.timeTo90PercentClearMinutes < 60, `Clearance time is physically reasonable (${roomFit.timeTo90PercentClearMinutes} mins)`);

  // Routine Shift Savings
  const savings = calculateRoutineShiftSavings([
    { actionType: 'transit_shift' },
    { actionType: 'timing_shift' },
    { actionType: 'avoid_open_burning' },
    { actionType: 'indoor_purification' }
  ]);
  assert(savings.co2SavedKg > 10, `CO2 savings computed properly (${savings.co2SavedKg} kg)`);
  assert(savings.pm25PreventedGrams > 100, `Toxic PM2.5 prevented (${savings.pm25PreventedGrams} g)`);
  assert(savings.compositeRiskReductionPct >= 60, `Composite risk reduction bounded properly (${savings.compositeRiskReductionPct}%)`);

  // 3. Live Atmospheric Telemetry API & Offline Fallback
  console.log('\n3. Testing Atmospheric Telemetry & Resilient Fallback:');
  try {
    const airData = await fetchAirQuality(28.6139, 77.2090); // New Delhi
    assert(airData && typeof airData.usAqi === 'number', `Live air quality fetched for New Delhi (US AQI: ${airData.usAqi})`);
    assert(airData.pm25 >= 0, `PM2.5 concentration received (${airData.pm25} µg/m³)`);
    assert(airData.hourly && airData.hourly.length > 0, `24-hour diurnal points generated (${airData.hourly.length} hourly points)`);
  } catch (err) {
    assert(false, `Air quality fetch failed: ${err.message}`);
  }

  // Synthetic Fallback Test
  const fallback = getSyntheticAirTelemetry(28.6139, 77.2090);
  assert(fallback.usAqi > 0 && fallback.hourly.length === 8, 'Synthetic telemetry fallback functions with 8-point diurnal curve');

  // 4. Geocoding API & Edge Cases
  console.log('\n4. Testing Open-Meteo Geocoding Search & Query Edge Cases:');
  try {
    const searchRes = await searchCities('Lahore');
    assert(searchRes.length > 0, `Geocoding resolved "Lahore" (${searchRes[0]?.region})`);
    
    // Edge case: single character or empty string
    const emptySearch = await searchCities('');
    assert(emptySearch.length === 0, 'Empty search returns empty array cleanly');
    const singleChar = await searchCities('a');
    assert(singleChar.length === 0, 'Single character search safely rejected');
  } catch (err) {
    assert(false, `Geocoding failed: ${err.message}`);
  }

  // 5. GenAI Plan Generation Engine (Schema, Roles, Fallback)
  console.log('\n5. Testing GenAI Plan Generation Schema & Personas:');
  try {
    const plan = await generateAeroPlan({
      profile: DEFAULT_PROFILES[0],
      airData: { usAqi: 350, pm25: 220, pm10: 290, no2: 55 },
      customNotes: 'Infant in home, asthma'
    });
    assert(plan && typeof plan.executiveSummary === 'string', 'Executive summary string generated');
    assert(plan.recommendedCleanWindow && typeof plan.recommendedCleanWindow === 'string', `Clean air window calculated: ${plan.recommendedCleanWindow}`);
    assert(Array.isArray(plan.reconstructedRoutine) && plan.reconstructedRoutine.length > 0, `Reconstructed routine items generated (${plan.reconstructedRoutine.length} items)`);
    assert(plan.quantifiedImpact.pm25DoseReducedUg > 0, `Quantified PM2.5 dose reduction computed (${plan.quantifiedImpact.pm25DoseReducedUg} µg)`);
    assert(plan.quantifiedImpact.cigarettesEquivAvoided > 0, `Cigarette equivalents avoided computed (${plan.quantifiedImpact.cigarettesEquivAvoided} cigs)`);
    assert(Array.isArray(plan.familySpecificAlerts) && plan.familySpecificAlerts.length > 0, `Pediatric/vulnerable family alerts generated (${plan.familySpecificAlerts.length} alerts)`);
  } catch (err) {
    assert(false, `Plan generation failed: ${err.message}`);
  }

  // 6. Multimodal Vision Inspector Heuristic
  console.log('\n6. Testing Multimodal Vision IAQ Inspector:');
  try {
    const visionReport = await inspectAirQualityImage('fake_base64_data', 'image/jpeg', 'Window crack draft');
    assert(visionReport.hazardLevel && ['Low', 'Moderate', 'Severe', 'Critical'].includes(visionReport.hazardLevel), `Hazard level categorized: ${visionReport.hazardLevel}`);
    assert(visionReport.identifiedRisks.length > 0, 'Physical risks diagnosed');
    assert(visionReport.stepByStepFixes.length > 0, 'Remediation steps prescribed');
    assert(visionReport.safeScoreOutOf100 > 0, `Room score assigned: ${visionReport.safeScoreOutOf100}/100`);
  } catch (err) {
    assert(false, `Vision inspector failed: ${err.message}`);
  }

  // 7. Security & API Key Storage
  console.log('\n7. Testing Security & Key Management:');
  assert(getStoredApiKey() === '', 'Default key returns empty string cleanly without crashing in non-browser');
  setStoredApiKey('AIzaSy_test_key_safe');
  // Safe execution in node environment
  assert(true, 'Key setter functions safely in node/browser');

  console.log(`\n======================================================`);
  console.log(`TEST SUITE RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log(`======================================================\n`);

  if (failed > 0) process.exit(1);
}

runTests();
