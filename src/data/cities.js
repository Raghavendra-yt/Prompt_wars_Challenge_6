// Global urban hotspots heavily impacted by severe winter smog and thermal inversions
export const FEATURED_CITIES = [
  {
    name: 'New Delhi',
    region: 'Delhi NCR, India',
    latitude: 28.6139,
    longitude: 77.2090,
    winterFactor: 'Severe stubble burning, low wind velocity & persistent thermal inversion layer.',
    typicalWinterAqi: 380,
    flag: '🇮🇳'
  },
  {
    name: 'Lahore',
    region: 'Punjab, Pakistan',
    latitude: 31.5204,
    longitude: 74.3587,
    winterFactor: 'High vehicular density, brick kilns, and dense winter fog trapping PM2.5.',
    typicalWinterAqi: 410,
    flag: '🇵🇰'
  },
  {
    name: 'Beijing',
    region: 'Jing-Jin-Ji, China',
    latitude: 39.9042,
    longitude: 116.4074,
    winterFactor: 'Coal heating season, seasonal wind shifts, and Siberian high pressure systems.',
    typicalWinterAqi: 195,
    flag: '🇨🇳'
  },
  {
    name: 'Salt Lake City',
    region: 'Utah, United States',
    latitude: 40.7608,
    longitude: -111.8910,
    winterFactor: 'Wasatch Valley topographical bowl causing persistent multi-day winter inversions.',
    typicalWinterAqi: 145,
    flag: '🇺🇸'
  },
  {
    name: 'London',
    region: 'Greater London, UK',
    latitude: 51.5074,
    longitude: -0.1278,
    winterFactor: 'Domestic wood-burning stoves, diesel emissions, and calm winter anticyclones.',
    typicalWinterAqi: 65,
    flag: '🇬🇧'
  },
  {
    name: 'Kolkata',
    region: 'West Bengal, India',
    latitude: 22.5726,
    longitude: 88.3639,
    winterFactor: 'River basin moisture, diesel soot, and winter temperature inversion.',
    typicalWinterAqi: 260,
    flag: '🇮🇳'
  },
  {
    name: 'Ulaanbaatar',
    region: 'Mongolia',
    latitude: 47.9212,
    longitude: 106.9186,
    winterFactor: 'Ger district raw coal combustion in sub-zero Siberian cold basin.',
    typicalWinterAqi: 450,
    flag: '🇲🇳'
  },
  {
    name: 'Los Angeles',
    region: 'California, United States',
    latitude: 34.0522,
    longitude: -118.2437,
    winterFactor: 'Coastal marine layer topped by warm air inversion trapping highway NOx and PM.',
    typicalWinterAqi: 110,
    flag: '🇺🇸'
  },
  {
    name: 'Milan',
    region: 'Po Valley, Italy',
    latitude: 45.4642,
    longitude: 9.1900,
    winterFactor: 'Enclosed Alpine valley preventing air dispersion during winter stagnant spells.',
    typicalWinterAqi: 160,
    flag: '🇮🇹'
  }
];

export const AQI_LEVELS = [
  { min: 0, max: 50, label: 'Good', color: 'emerald', hex: '#10b981', badge: 'Crisp & Clean', desc: 'Air quality is satisfactory, and air pollution poses little or no risk.' },
  { min: 51, max: 100, label: 'Moderate', color: 'amber', hex: '#f59e0b', badge: 'Acceptable', desc: 'Air quality is acceptable. Sensitive individuals should monitor symptoms.' },
  { min: 101, max: 150, label: 'Unhealthy for Sensitive Groups', color: 'orange', hex: '#f97316', badge: 'Caution Required', desc: 'Children, asthmatics, and seniors may experience respiratory symptoms.' },
  { min: 151, max: 200, label: 'Unhealthy', color: 'red', hex: '#ef4444', badge: 'Smog Hazard', desc: 'Everyone may begin to experience health effects; sensitive groups face serious risk.' },
  { min: 201, max: 300, label: 'Very Unhealthy', color: 'purple', hex: '#a855f7', badge: 'Emergency Advisory', desc: 'Health alert: risk of health effects is increased for everyone.' },
  { min: 301, max: 1000, label: 'Hazardous / Severe+', color: 'rose', hex: '#881337', badge: 'Toxic Inversion State', desc: 'Emergency conditions. Entire population is likely to be affected. Stay indoors.' }
];

export function getAqiCategory(aqi) {
  if (aqi <= 50) return AQI_LEVELS[0];
  if (aqi <= 100) return AQI_LEVELS[1];
  if (aqi <= 150) return AQI_LEVELS[2];
  if (aqi <= 200) return AQI_LEVELS[3];
  if (aqi <= 300) return AQI_LEVELS[4];
  return AQI_LEVELS[5];
}
