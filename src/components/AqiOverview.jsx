import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts';
import { Wind, ShieldAlert, Sun, Moon, Info, ChevronDown, ChevronUp, Droplets, Activity, Thermometer } from 'lucide-react';
import { getAqiCategory, AQI_LEVELS } from '../data/cities';
import { calculateCigaretteEquivalent } from '../services/impactEngine';

export default function AqiOverview({ airData, selectedCity, onNavigateToRoutine }) {
  const [showInversionScience, setShowInversionScience] = useState(false);

  const aqi = airData ? airData.usAqi : 160;
  const aqiCat = getAqiCategory(aqi);
  const pm25 = airData ? airData.pm25 : 65;
  const cigarettesDaily = calculateCigaretteEquivalent(pm25, 24);

  const pollutants = [
    {
      name: 'PM2.5',
      fullName: 'Fine Particulate Matter (<2.5 µm)',
      value: pm25,
      unit: 'µg/m³',
      whoLimit: 15,
      severityRatio: (pm25 / 15).toFixed(1),
      desc: 'Penetrates deep into pulmonary alveoli and enters the bloodstream.',
      color: pm25 > 35 ? 'text-red-400' : 'text-emerald-400'
    },
    {
      name: 'PM10',
      fullName: 'Coarse Particulate (<10 µm)',
      value: airData?.pm10 || 90,
      unit: 'µg/m³',
      whoLimit: 45,
      severityRatio: ((airData?.pm10 || 90) / 45).toFixed(1),
      desc: 'Dust, pollen, and road gravel that irritate upper airways and trachea.',
      color: (airData?.pm10 || 90) > 100 ? 'text-orange-400' : 'text-emerald-400'
    },
    {
      name: 'NO2',
      fullName: 'Nitrogen Dioxide',
      value: airData?.no2 || 38,
      unit: 'µg/m³',
      whoLimit: 25,
      severityRatio: ((airData?.no2 || 38) / 25).toFixed(1),
      desc: 'Emitted from vehicular combustion and gas cookstoves; triggers asthma.',
      color: (airData?.no2 || 38) > 25 ? 'text-amber-400' : 'text-emerald-400'
    },
    {
      name: 'O3',
      fullName: 'Ground Ozone',
      value: airData?.o3 || 45,
      unit: 'µg/m³',
      whoLimit: 100,
      severityRatio: ((airData?.o3 || 45) / 100).toFixed(1),
      desc: 'Photochemical oxidant corrosive to lung linings; peaks in sunshine.',
      color: (airData?.o3 || 45) > 100 ? 'text-red-400' : 'text-emerald-400'
    },
    {
      name: 'SO2',
      fullName: 'Sulphur Dioxide',
      value: airData?.so2 || 12,
      unit: 'µg/m³',
      whoLimit: 40,
      severityRatio: ((airData?.so2 || 12) / 40).toFixed(1),
      desc: 'Industrial and coal burning by-product causing bronchoconstriction.',
      color: (airData?.so2 || 12) > 40 ? 'text-red-400' : 'text-emerald-400'
    },
    {
      name: 'CO',
      fullName: 'Carbon Monoxide',
      value: airData?.co || 850,
      unit: 'µg/m³',
      whoLimit: 4000,
      severityRatio: ((airData?.co || 850) / 4000).toFixed(1),
      desc: 'Incomplete combustion byproduct that reduces oxygen delivery to heart.',
      color: (airData?.co || 850) > 4000 ? 'text-red-400' : 'text-emerald-400'
    }
  ];

  const hourlyData = airData?.hourly || [];

  return (
    <div className="space-y-6">
      
      {/* Top Banner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Main AQI Severity Gauge Card */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Smog Index</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                {airData?.source === 'live_open_meteo' ? 'Live Telemetry' : 'Model Simulation'}
              </span>
            </div>

            <div className="flex items-baseline gap-4 my-2">
              <span className="text-6xl font-extrabold font-mono tracking-tight" style={{ color: aqiCat.hex }}>
                {aqi}
              </span>
              <div>
                <div className="text-lg font-bold text-white flex items-center gap-2">
                  <span>{aqiCat.label}</span>
                </div>
                <div className="text-xs font-medium text-slate-400">
                  {aqiCat.badge}
                </div>
              </div>
            </div>

            {/* Visual Gradient Spectrum Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 via-orange-500 via-red-500 to-rose-950 p-[1px] relative">
                {/* Marker for current AQI */}
                <div
                  className="w-4 h-4 bg-white rounded-full shadow-lg border-2 border-slate-950 absolute -top-[3px] -translate-x-1/2 transition-all duration-500"
                  style={{ left: `${Math.min(100, Math.max(0, (aqi / 400) * 100))}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0 (Good)</span>
                <span>100</span>
                <span>200</span>
                <span>300 (Hazardous)</span>
                <span>400+</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 mt-4 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {aqiCat.desc}
            </p>
          </div>

          {/* Berkeley Earth Equivalent Cigarette Exposure Metric */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <div>
              <div className="text-[11px] text-slate-400 font-medium">Daily Breathing Equivalent:</div>
              <div className="text-sm font-semibold text-rose-300 flex items-center gap-1.5 mt-0.5">
                <span>🚬 Inhaling <strong className="text-rose-400 font-bold">{cigarettesDaily} cigarettes</strong> / 24h</span>
              </div>
            </div>
            <button
              onClick={onNavigateToRoutine}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1"
            >
              <span>Re-optimize Day</span>
              <span>→</span>
            </button>
          </div>

        </div>

        {/* 24-Hour Diurnal Inversion & Smog Curve */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>24-Hour Diurnal Smog & Inversion Cycle</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Surface radiative cooling traps toxic aerosols early; afternoon solar heating breaks the inversion.
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-3 text-[11px]">
                <div className="flex items-center gap-1 text-red-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/30 border border-red-500"></span>
                  <span>Inversion Trap (Stay Indoors)</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/30 border border-emerald-500"></span>
                  <span>Clean Air Lift Window</span>
                </div>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-slate-950 border border-slate-700 p-2.5 rounded-xl shadow-xl text-xs space-y-1">
                            <div className="font-bold text-slate-200">{d.time}</div>
                            <div className="text-emerald-400 font-mono font-semibold">AQI: {d.aqi}</div>
                            <div className="text-slate-400 font-mono">PM2.5: {d.pm25} µg/m³</div>
                            <div className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                              d.isCleanWindow ? 'bg-emerald-500/20 text-emerald-300' : (d.isInversionRisk ? 'bg-red-500/20 text-red-300' : 'bg-slate-800 text-slate-300')
                            }`}>
                              {d.status}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <ReferenceLine y={100} stroke="#f59e0b" strokeDasharray="3 3" />
                  <ReferenceLine y={200} stroke="#ef4444" strokeDasharray="3 3" />
                  <Area
                    type="monotone"
                    dataKey="aqi"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#aqiGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Schedule Shift Indicator */}
          <div className="mt-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" />
              <span className="text-slate-300">
                Peak Safe Window: <strong className="text-emerald-300 font-bold">1:30 PM - 3:30 PM</strong> (Air out home for 20m & run errands)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Moon className="w-4 h-4 text-purple-400" />
              <span className="text-slate-400 hidden sm:inline">
                Inversion Trap: <strong className="text-rose-400">10:00 PM - 10:00 AM</strong>
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Atmospheric Science Explainer Expander */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowInversionScience(!showInversionScience)}
          className="w-full px-5 py-3 text-left flex items-center justify-between text-xs font-semibold text-slate-300 hover:bg-slate-800/50 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-emerald-400" />
            <span>Why Winter Smog is 300% More Lethal: The Physics of Thermal Inversions</span>
          </span>
          {showInversionScience ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showInversionScience && (
          <div className="px-5 py-4 border-t border-slate-800 text-xs text-slate-300 space-y-3 bg-slate-950/40">
            <p>
              In normal summer conditions, warm air near the ground rises upward through the cooler upper atmosphere, carrying vehicular and industrial pollution away in vertical convection currents.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="font-bold text-rose-400 mb-1">1. The Cold Lid Formation</div>
                <p className="text-slate-400 text-[11px]">
                  On clear, calm winter nights, the ground rapidly radiates its heat into space. A shallow layer of cold, dense air settles at street level, capped by a warmer inversion layer above that acts as a physical lid.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="font-bold text-amber-400 mb-1">2. Zero Dispersion & Trapping</div>
                <p className="text-slate-400 text-[11px]">
                  Because the cold ground air cannot rise, 100% of morning vehicle exhaust, diesel soot, and stove emissions remain trapped in the bottom 100-200 meters where families walk, jog, and wait for transit.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div className="font-bold text-emerald-400 mb-1">3. The Afternoon Solar Break</div>
                <p className="text-slate-400 text-[11px]">
                  Around 1:00 PM - 3:30 PM, sunlight finally penetrates and warms the surface. Convection plumes break through the inversion lid, expanding the mixing depth up to 1,200m and diluting particulate matter by up to 70%.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Six Key Pollutant Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
            <Wind className="w-4 h-4 text-emerald-400" />
            <span>Pollutant Breakdown & WHO Health Thresholds</span>
          </h3>
          <span className="text-xs text-slate-400">Updated in real-time</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pollutants.map((p, idx) => (
            <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm text-white">{p.name}</span>
                  <span className={`text-xs font-mono font-bold ${p.color}`}>
                    {p.value} {p.unit}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mb-2 font-medium">{p.fullName}</div>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">{p.desc}</p>
              </div>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">WHO Safe Threshold: {p.whoLimit} {p.unit}</span>
                <span className={`font-semibold ${parseFloat(p.severityRatio) > 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {p.severityRatio}x WHO Limit
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
