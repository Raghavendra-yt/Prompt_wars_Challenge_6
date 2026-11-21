import React, { useState } from 'react';
import { Flame, CheckCircle, ArrowRight, ShieldCheck, Leaf, TrendingDown, Award, Database } from 'lucide-react';
import { SUSTAINABLE_ALTERNATIVES } from '../data/indoorHacks';
import { recordPledge } from '../services/apiClient';

export default function SustainableAlternatives() {
  const [pledgedActions, setPledgedActions] = useState({});

  const togglePledge = (idx) => {
    const isNowPledged = !pledgedActions[idx];
    setPledgedActions(prev => ({ ...prev, [idx]: isNowPledged }));

    if (isNowPledged) {
      const item = SUSTAINABLE_ALTERNATIVES[idx];
      recordPledge({
        actionType: item.sustainableAlternative,
        co2SavedKg: parseFloat(item.co2SavedPerAction) || 4.2,
        pm25PreventedGrams: parseFloat(item.pm25Avoided) || 18.0,
        cigarettesAvoided: 3.5
      });
    }
  };

  const totalPledged = Object.values(pledgedActions).filter(Boolean).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-500/20 text-teal-400">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Sustainable Alternatives & High-Emission Habit Shifts</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Replacing toxic winter combustion practices with clean, community-scale alternatives that stop smog at the source.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-300">Pledged Shifts Today:</span>
            <span className="font-bold font-mono text-emerald-400">{totalPledged} of {SUSTAINABLE_ALTERNATIVES.length}</span>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="space-y-4">
        {SUSTAINABLE_ALTERNATIVES.map((item, idx) => {
          const isPledged = !!pledgedActions[idx];
          return (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all ${
                isPledged
                  ? 'bg-slate-900/95 border-emerald-500/40 ring-1 ring-emerald-500/20'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Traditional Toxic Practice */}
                <div className="lg:col-span-4 bg-red-950/20 border border-red-500/20 rounded-xl p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block mb-1">
                    High-Emission Winter Practice
                  </span>
                  <h4 className="font-bold text-sm text-slate-100 mb-1">{item.traditionalAction}</h4>
                  <p className="text-xs text-rose-300/80 leading-relaxed">{item.harmfulEffect}</p>
                </div>

                {/* Arrow / Shift Indicator */}
                <div className="lg:col-span-1 flex justify-center text-slate-500">
                  <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90 lg:rotate-0" />
                </div>

                {/* Sustainable Alternative */}
                <div className="lg:col-span-4 bg-emerald-950/20 border border-emerald-500/25 rounded-xl p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                    Clean Sustainable Alternative
                  </span>
                  <h4 className="font-bold text-sm text-white mb-1">{item.sustainableAlternative}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-2">{item.actionSteps}</p>
                  
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      -{item.co2SavedPerAction}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">
                      -{item.pm25Avoided}
                    </span>
                  </div>
                </div>

                {/* Pledge Action Button */}
                <div className="lg:col-span-3 flex flex-col items-center justify-center">
                  <button
                    onClick={() => togglePledge(idx)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      isPledged
                        ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    <CheckCircle className={`w-4 h-4 ${isPledged ? 'text-slate-950' : 'text-slate-400'}`} />
                    <span>{isPledged ? 'Pledged for Today ✓' : 'Pledge this Shift'}</span>
                  </button>
                  <span className="text-[10px] text-slate-500 mt-1.5 text-center">
                    {isPledged ? 'Counts toward community clean air tally' : 'Click to commit to clean alternative'}
                  </span>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
