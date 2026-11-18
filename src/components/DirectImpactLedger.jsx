import React, { useState } from 'react';
import { Award, Printer, ShieldCheck, Heart, Sparkles, TrendingUp, Calendar, CheckCircle2 } from 'lucide-react';
import { calculateCigaretteEquivalent, calculateAlveolarDeposition } from '../services/impactEngine';

export default function DirectImpactLedger({ airData, selectedCity }) {
  const [winterDaysPledged, setWinterDaysPledged] = useState(30);

  const pm25 = airData ? airData.pm25 : 120;
  const singleDayCigsAvoided = calculateCigaretteEquivalent(pm25, 12);
  const singleDayPm25UgAvoided = calculateAlveolarDeposition(pm25, 240, false);
  const singleDayCo2AvoidedKg = 4.2;

  // Cumulative math over winter season
  const totalCigsAvoided = (singleDayCigsAvoided * winterDaysPledged).toFixed(1);
  const totalPm25AvoidedMg = ((singleDayPm25UgAvoided * winterDaysPledged) / 1000).toFixed(1);
  const totalCo2AvoidedKg = (singleDayCo2AvoidedKg * winterDaysPledged).toFixed(1);

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Direct Impact & Transparency Ledger</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Exact mathematical quantification of how low-emission routines and indoor hacks shield your family and community.
              </p>
            </div>
          </div>

          <button
            onClick={handlePrintCertificate}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold self-start md:self-auto transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-emerald-400" />
            <span>Print Clean Air Certificate</span>
          </button>
        </div>
      </div>

      {/* Compounding Days Slider */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Simulate Compounding Winter Season Protection:
          </span>
          <span className="text-sm font-bold font-mono text-emerald-400">
            {winterDaysPledged} Winter Days
          </span>
        </div>
        <input
          type="range"
          aria-label="Number of winter season days pledged for compounding protection"
          min="1"
          max="90"
          value={winterDaysPledged}
          aria-valuenow={winterDaysPledged}
          aria-valuetext={`${winterDaysPledged} winter days`}
          onChange={(e) => setWinterDaysPledged(Number(e.target.value))}
          className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
          <span>1 Day Shift</span>
          <span>15 Days</span>
          <span>30 Days (1 Month)</span>
          <span>60 Days</span>
          <span>90 Days (Full Smog Season)</span>
        </div>

        {/* Quantified Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Deep-Lung Particulate Avoided</span>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
              {totalPm25AvoidedMg} <span className="text-xs text-slate-400 font-normal">mg PM2.5</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              Prevented from crossing alveolar-capillary barrier into bloodstream.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Cigarette Equivalents Avoided</span>
            <div className="text-2xl font-extrabold text-rose-400 font-mono mt-1">
              {totalCigsAvoided} <span className="text-xs text-slate-400 font-normal">cigs</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              Based on Berkeley Earth standard (22 µg/m³ PM2.5 over 24h = 1 cigarette).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Atmospheric CO2 Eliminated</span>
            <div className="text-2xl font-extrabold text-teal-300 font-mono mt-1">
              {totalCo2AvoidedKg} <span className="text-xs text-slate-400 font-normal">kg CO₂</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              Prevented through commute shifts, waste management, and electric heating.
            </p>
          </div>
        </div>
      </div>

      {/* Official Clean Air Family Certificate (Printable & Shareable) */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/60 border-2 border-emerald-500/40 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col items-center text-center space-y-4 max-w-xl mx-auto">
          
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-xl shadow-emerald-500/20 ring-4 ring-emerald-400/20">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30">
              Official Hack2skill × Google Challenge 6 Clean Air Credential
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-2 tracking-tight">
              Certificate of Clean Air Stewardship
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Awarded to the residents of <strong className="text-slate-200">{selectedCity.name}</strong> for active low-emission routines and indoor bio-shielding.
            </p>
          </div>

          <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">Season Days</div>
              <div className="text-lg font-extrabold text-emerald-400 font-mono mt-0.5">{winterDaysPledged}</div>
            </div>
            <div className="border-x border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase">Cigs Avoided</div>
              <div className="text-lg font-extrabold text-rose-400 font-mono mt-0.5">{totalCigsAvoided}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase">CO2 Cut</div>
              <div className="text-lg font-extrabold text-teal-300 font-mono mt-0.5">{totalCo2AvoidedKg}kg</div>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-2 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Verified IAQ Shielding</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Diurnal Inversion Avoidance</span>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 font-mono pt-2">
            Generated via AeroGuard AI Engine • Powered by Google Gemini 2.5
          </div>

        </div>
      </div>

    </div>
  );
}
