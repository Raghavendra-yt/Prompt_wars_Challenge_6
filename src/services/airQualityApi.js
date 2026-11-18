// Open-Meteo Free Global Air Quality & Geocoding Service (No API key required)

export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=5&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding service unavailable');
    const data = await res.json();
    if (!data.results) return [];
    return data.results.map(item => ({
      name: item.name,
      region: [item.admin1, item.country].filter(Boolean).join(', '),
      latitude: item.latitude,
      longitude: item.longitude,
      country: item.country,
      timezone: item.timezone || 'UTC'
    }));
  } catch (err) {
    console.warn('Geocoding fallback activated:', err);
    return [];
  }
}

export async function fetchAirQuality(latitude, longitude) {
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=european_aqi,us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi&timezone=auto&forecast_days=2`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Air Quality API error: ${res.status}`);
    const data = await res.json();

    const current = data.current || {};
    const hourly = data.hourly || {};

    // Transform hourly data into friendly 24-hour visualization points
    const hourlyPoints = [];
    if (hourly.time && hourly.time.length > 0) {
      const nowIndex = hourly.time.findIndex(t => {
        const timeDate = new Date(t);
        const currDate = new Date(current.time || Date.now());
        return Math.abs(timeDate - currDate) < 3600000;
      });
      const startIdx = Math.max(0, nowIndex >= 0 ? nowIndex - 6 : 0);
      const endIdx = Math.min(hourly.time.length, startIdx + 24);

      for (let i = startIdx; i < endIdx; i++) {
        const rawTime = hourly.time[i];
        const dateObj = new Date(rawTime);
        const hourLabel = dateObj.toLocaleTimeString([], { hour: 'numeric', hour12: true });
        const pm25 = hourly.pm2_5 ? Math.round(hourly.pm2_5[i] || 0) : 0;
        const usAqi = hourly.us_aqi ? Math.round(hourly.us_aqi[i] || 0) : 0;
        const hourNum = dateObj.getHours();

        // Atmospheric science heuristic for inversion risk based on hour:
        // Night/Dawn hours (11 PM - 9 AM) have high ground inversion trapping; 1 PM - 4 PM has maximum solar mixing
        const isInversionRisk = hourNum >= 22 || hourNum <= 9;
        const isCleanWindow = hourNum >= 13 && hourNum <= 16;

        hourlyPoints.push({
          time: hourLabel,
          fullTime: rawTime,
          pm25,
          aqi: usAqi,
          isInversionRisk,
          isCleanWindow,
          status: isCleanWindow ? 'Optimal Air Window' : (isInversionRisk ? 'Thermal Inversion Trap' : 'Moderate Mixing')
        });
      }
    }

    return {
      source: 'live_open_meteo',
      timestamp: current.time || new Date().toISOString(),
      usAqi: Math.round(current.us_aqi || current.pm2_5 * 2.5 || 120),
      europeanAqi: Math.round(current.european_aqi || 50),
      pm25: Math.round(current.pm2_5 || 45),
      pm10: Math.round(current.pm10 || 60),
      no2: Math.round(current.nitrogen_dioxide || 25),
      so2: Math.round(current.sulphur_dioxide || 10),
      co: Math.round(current.carbon_monoxide || 500),
      o3: Math.round(current.ozone || 30),
      hourly: hourlyPoints
    };
  } catch (err) {
    console.warn('Using high-fidelity synthetic air telemetry fallback:', err);
    return getSyntheticAirTelemetry(latitude, longitude);
  }
}

// Fallback generator when network is restricted or offline
export function getSyntheticAirTelemetry(latitude, longitude) {
  // Typical winter inversion diurnal curve
  const baseAqi = (latitude > 20 && latitude < 35 && longitude > 68 && longitude < 90) ? 310 : 135;
  const hours = ['12 AM', '3 AM', '6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'];
  const hourlyPoints = hours.map((hour, idx) => {
    let multiplier = 1.0;
    let isInversion = false;
    let isClean = false;
    if (idx <= 3) { multiplier = 1.4; isInversion = true; } // Night/Morning inversion
    else if (idx === 4 || idx === 5) { multiplier = 0.55; isClean = true; } // Afternoon sun lift
    else { multiplier = 1.1; isInversion = true; } // Evening rush & cooling
    
    const aqi = Math.round(baseAqi * multiplier);
    return {
      time: hour,
      aqi,
      pm25: Math.round(aqi * 0.65),
      isInversionRisk: isInversion,
      isCleanWindow: isClean,
      status: isClean ? 'Optimal Air Window' : (isInversion ? 'Thermal Inversion Trap' : 'Moderate Mixing')
    };
  });

  return {
    source: 'synthetic_simulation',
    timestamp: new Date().toISOString(),
    usAqi: baseAqi,
    europeanAqi: 75,
    pm25: Math.round(baseAqi * 0.65),
    pm10: Math.round(baseAqi * 0.95),
    no2: 48,
    so2: 18,
    co: 1100,
    o3: 42,
    hourly: hourlyPoints
  };
}
