// Scientific Impact Modeling Engine for Urban Smog and Sustainable Behavioral Shifts

/**
 * Calculates equivalent cigarettes inhaled based on Berkeley Earth air pollution methodology:
 * 1 cigarette/day ≈ 22 µg/m³ of PM2.5 exposure over 24 hours.
 * @param {number} pm25Concentration - in µg/m³
 * @param {number} hoursExposed - hours in that environment
 */
export function calculateCigaretteEquivalent(pm25Concentration, hoursExposed = 24) {
  const dailyDose = (pm25Concentration * (hoursExposed / 24));
  return Math.max(0, parseFloat((dailyDose / 22).toFixed(1)));
}

/**
 * Calculates estimated PM2.5 alveolar lung deposition in micrograms (µg)
 * Using standard adult minute ventilation (VE ~ 12 L/min resting, 45 L/min exercise)
 * and alveolar deposition fraction (approx 35-50% for fine particles).
 */
export function calculateAlveolarDeposition(pm25Concentration, durationMinutes, isExercise = false) {
  // Volume of air breathed in m³ (1 L = 0.001 m³)
  const ventilationRateLpm = isExercise ? 42 : 12;
  const totalVolumeM3 = (ventilationRateLpm * durationMinutes) / 1000;
  // Inhaled mass in micrograms
  const inhaledMassUg = totalVolumeM3 * pm25Concentration;
  // Deposition fraction in alveolar deep lung tissue
  const depositionFraction = 0.42;
  return Math.round(inhaledMassUg * depositionFraction);
}

/**
 * Calculates Room Air Changes per Hour (ACH) and Clean Air Delivery Rate (CADR)
 * Room Volume = Area (sq ft) * Ceiling Height (ft) in cubic feet
 * ACH = (CADR * 60) / Room Volume
 */
export function calculateRoomFiltration(roomSqFt, ceilingHeightFt = 9, fanCfm = 300, filterEfficiency = 0.85) {
  const roomVolumeCuFt = roomSqFt * ceilingHeightFt;
  const effectiveCadr = Math.round(fanCfm * filterEfficiency);
  const ach = parseFloat(((effectiveCadr * 60) / roomVolumeCuFt).toFixed(1));
  
  // Safe target for health in severe smog is >= 4 to 6 ACH
  let rating = 'Adequate';
  if (ach < 3) rating = 'Underpowered (Need higher CFM or 2nd unit)';
  else if (ach >= 5) rating = 'Medical/Hospital-Grade Defense (Excellent)';
  else if (ach >= 3.5) rating = 'Strong Residential Protection';

  return {
    roomVolumeCuFt,
    effectiveCadr,
    ach,
    rating,
    timeTo90PercentClearMinutes: Math.round(138 / ach) // ln(10) / (ACH/60)
  };
}

/**
 * Calculates environmental savings when switching routine to sustainable alternative
 */
export function calculateRoutineShiftSavings(routineItems) {
  let co2SavedKg = 0;
  let pm25PreventedGrams = 0;
  let riskReductionPct = 0;

  routineItems.forEach(item => {
    if (item.actionType === 'transit_shift') {
      // Switching 15km car drive to metro/bus
      co2SavedKg += 2.8;
      pm25PreventedGrams += 14;
    } else if (item.actionType === 'avoid_open_burning') {
      co2SavedKg += 8.5;
      pm25PreventedGrams += 120;
    } else if (item.actionType === 'timing_shift') {
      // Shifting jog or errand from 7 AM inversion to 2 PM lift window
      // Does not change tailpipe, but slashes personal intake
      riskReductionPct += 25;
    } else if (item.actionType === 'indoor_purification') {
      riskReductionPct += 35;
    }
  });

  return {
    co2SavedKg: parseFloat(co2SavedKg.toFixed(1)),
    pm25PreventedGrams: parseFloat(pm25PreventedGrams.toFixed(1)),
    compositeRiskReductionPct: Math.min(85, Math.max(30, riskReductionPct))
  };
}
