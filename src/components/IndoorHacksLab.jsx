import React, { useState } from 'react';
import { ShieldCheck, Wind, Wrench, Droplets, CheckSquare, Square, DollarSign, Sparkles, AlertTriangle, Sprout, Layers, Database, Check } from 'lucide-react';
import { INDOOR_HACKS } from '../data/indoorHacks';
import { calculateRoomFiltration } from '../services/impactEngine';
import { recordPurifierBuild } from '../services/apiClient';

export default function IndoorHacksLab({ airData }) {
  // CADR Lab State
  const [roomSqFt, setRoomSqFt] = useState(300);
  const [ceilingHeight, setCeilingHeight] = useState(9);
  const [fanCfm, setFanCfm] = useState(350);
  const [filterType, setFilterType] = useState('merv13'); // 'merv13' | 'merv11' | 'hepa'
  const [loggedToDb, setLoggedToDb] = useState(false);

  // Checklist state for DIY Assembly
  const [completedSteps, setCompletedSteps] = useState({});

  const filterEfficiency = filterType === 'merv13' ? 0.85 : (filterType === 'hepa' ? 0.99 : 0.65);
  const filtration = calculateRoomFiltration(roomSqFt, ceilingHeight, fanCfm, filterEfficiency);

  // Financial calculation
  const diyCost = 32;
  const commercialHepaCost = 350;
  const dollarsSaved = commercialHepaCost - diyCost;

  const handleLogBuild = async () => {
    setLoggedToDb(true);
    await recordPurifierBuild({
      roomSqFt,
      cadrCfm: filtration.effectiveCadr,
      ach: filtration.ach,
      dollarsSaved
    });
    setTimeout(() => setLoggedToDb(false), 4000);
  };

  const toggleStep = (stepIdx) => {
    setCompletedSteps(prev => ({ ...prev, [stepIdx]: !prev[stepIdx] }));
  };

  // Phytoremediation calculations (1 plant per 100 sq ft)
  const plantsRecommended = Math.max(2, Math.round(roomSqFt / 80));

  const corsiHack = INDOOR_HACKS.find(h => h.id === 'corsi-rosenthal');

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Indoor Air Quality (IAQ) Bio-Hacks & Engineering Lab</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Science-backed, low-cost modifications to achieve medical-grade indoor air during severe winter smog episodes.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Corsi-Rosenthal CADR Engineering Lab */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
              Interactive Physics Simulator
            </span>
            <h3 className="text-sm font-bold text-white mt-1 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-emerald-400" />
              <span>DIY Corsi-Rosenthal Purifier & CADR Sizing Calculator</span>
            </h3>
          </div>
          <div className="text-xs text-slate-400">
            Formula: <code className="text-emerald-300 font-mono">ACH = (CADR × 60) / Room Volume</code>
          </div>
        </div>

        {/* Sliders and Live Outputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Room Area Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Room Floor Area:</span>
                <span className="text-emerald-400 font-mono font-bold">{roomSqFt} sq. ft ({Math.round(roomSqFt * 0.0929)} m²)</span>
              </div>
              <input
                type="range"
                aria-label="Room Floor Area in square feet"
                min="100"
                max="800"
                step="25"
                value={roomSqFt}
                aria-valuenow={roomSqFt}
                aria-valuetext={`${roomSqFt} square feet`}
                onChange={(e) => setRoomSqFt(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Ceiling Height */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Ceiling Height:</span>
                <span className="text-emerald-400 font-mono font-bold">{ceilingHeight} ft ({Math.round(ceilingHeight * 0.3048)} m)</span>
              </div>
              <input
                type="range"
                aria-label="Room ceiling height in feet"
                min="8"
                max="14"
                step="0.5"
                value={ceilingHeight}
                aria-valuenow={ceilingHeight}
                aria-valuetext={`${ceilingHeight} feet`}
                onChange={(e) => setCeilingHeight(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Fan CFM */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium">Box Fan Airflow Rating:</span>
                <span className="text-emerald-400 font-mono font-bold">{fanCfm} CFM (Cubic Feet / Min)</span>
              </div>
              <input
                type="range"
                aria-label="Box fan airflow rating in cubic feet per minute"
                min="200"
                max="550"
                step="25"
                value={fanCfm}
                aria-valuenow={fanCfm}
                aria-valuetext={`${fanCfm} cubic feet per minute`}
                onChange={(e) => setFanCfm(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-slate-500">Standard 20-inch utility box fan provides ~300-400 CFM on medium</span>
            </div>

            {/* Filter Media Choice */}
            <div>
              <label className="text-xs text-slate-300 font-medium block mb-1.5">Filter Media Rating:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'merv11', label: 'MERV-11', sub: '65% PM2.5' },
                  { id: 'merv13', label: 'MERV-13 (Recommended)', sub: '85% PM2.5' },
                  { id: 'hepa', label: 'True HEPA H13', sub: '99.9% PM2.5' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setFilterType(f.id)}
                    className={`p-2 rounded-lg text-left text-xs border transition-all ${
                      filterType === f.id
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-semibold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>{f.label}</div>
                    <div className="text-[10px] text-slate-500">{f.sub}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6 bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Calculated Filtration Output</span>
                <span className="text-xs px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/20 text-emerald-300">
                  {filtration.rating}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Effective CADR</span>
                  <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
                    {filtration.effectiveCadr} <span className="text-xs text-slate-400 font-normal">CFM</span>
                  </div>
                  <span className="text-[10px] text-slate-500">Clean Air Delivery Rate</span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Air Changes / Hour</span>
                  <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-0.5">
                    {filtration.ach} <span className="text-xs text-slate-400 font-normal">ACH</span>
                  </div>
                  <span className="text-[10px] text-slate-500">WHO target: &gt; 4.0 ACH</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-300">Time to clear 90% of toxic particles:</span>
                <span className="font-mono font-bold text-teal-300">{filtration.timeTo90PercentClearMinutes} minutes</span>
              </div>
            </div>

            {/* Financial Savings Callout */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 bg-gradient-to-r from-emerald-950/40 to-slate-900 p-3 rounded-xl border border-emerald-500/20 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>Cost Savings vs Commercial HEPA</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  DIY Build: <strong className="text-white">${diyCost}</strong> vs Commercial: <strong className="text-slate-400">${commercialHepaCost}</strong>
                </div>
              </div>
              <div className="text-lg font-extrabold text-emerald-400 font-mono">
                +${dollarsSaved} Saved
              </div>
            </div>

            {/* Log Build to SQLite3 Button */}
            <button
              onClick={handleLogBuild}
              className={`w-full mt-3 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                loggedToDb
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              {loggedToDb ? <Check className="w-4 h-4 text-emerald-400" /> : <Database className="w-4 h-4 text-emerald-400" />}
              <span>{loggedToDb ? 'Logged to SQLite3 Community Defense Ledger! ✓' : 'Log Completed Unit to Community Database (+1)'}</span>
            </button>

          </div>

        </div>

        {/* Step-by-Step Assembly Checklist */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            <span>Interactive 5-Step Corsi-Rosenthal Assembly Checklist</span>
          </h4>
          <div className="space-y-2">
            {corsiHack?.instructions.map((step, idx) => {
              const isChecked = !!completedSteps[idx];
              return (
                <div
                  key={idx}
                  onClick={() => toggleStep(idx)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                    isChecked
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-slate-200'
                      : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <button className="mt-0.5 text-emerald-400 shrink-0">
                    {isChecked ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                  </button>
                  <div className="text-xs leading-relaxed">
                    <span className="font-semibold text-slate-100 mr-2">Step {idx + 1}:</span>
                    <span className={isChecked ? 'line-through text-slate-400' : ''}>{step}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Catalog of Additional Verified IAQ Hacks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Complete Scientific IAQ Protocol Catalog</span>
          </h3>
          <span className="text-xs text-slate-400">Zero & Low-cost household interventions</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {INDOOR_HACKS.filter(h => h.id !== 'corsi-rosenthal').map((hack) => (
            <div key={hack.id} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    {hack.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    Est. Cost: {hack.estCost}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-white mb-1">{hack.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">{hack.description}</p>

                <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs mb-3">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Action Steps:</div>
                  {hack.instructions.slice(0, 2).map((ins, iIdx) => (
                    <div key={iIdx} className="text-slate-300 text-[11px] flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{ins}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                <span className="text-teal-300 font-medium">Impact: {hack.efficiency}</span>
                <span className="text-slate-500">{hack.difficulty}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
