import React, { useState } from 'react';
import { Sparkles, Clock, ShieldCheck, ArrowRight, Volume2, VolumeX, CheckCircle2, User, RefreshCw, AlertCircle, Leaf } from 'lucide-react';
import { DEFAULT_PROFILES } from '../data/defaultProfiles';
import { generateAeroPlan } from '../services/geminiApi';
import { speakText, stopSpeaking } from '../services/audioService';

export default function RoutineOptimizer({
  airData,
  selectedCity,
  hasApiKey
}) {
  const [selectedProfileIndex, setSelectedProfileIndex] = useState(0);
  const [customNotes, setCustomNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [planResult, setPlanResult] = useState(null);

  const activeProfile = DEFAULT_PROFILES[selectedProfileIndex];

  // Generate or regenerate plan
  const handleGeneratePlan = async () => {
    setIsGenerating(true);
    try {
      const plan = await generateAeroPlan({
        profile: activeProfile,
        airData: airData || { usAqi: 240, pm25: 140, pm10: 190, no2: 45 },
        customNotes
      });
      setPlanResult(plan);
    } catch (err) {
      console.error('Plan generation failed:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Initial plan generation on first render if null
  React.useEffect(() => {
    if (!planResult) {
      handleGeneratePlan();
    }
  }, [selectedProfileIndex, selectedCity]);

  const handleToggleVoice = () => {
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
    } else {
      if (!planResult) return;
      const speech = `Here is your optimized low-emission routine for ${selectedCity.name}. ${planResult.executiveSummary} Inversion peak breaks at ${planResult.recommendedCleanWindow}. Key changes: ${planResult.reconstructedRoutine.map(r => `At ${r.optimizedTime}: ${r.action}`).join('. ')}`;
      setIsPlayingAudio(true);
      speakText(speech, () => setIsPlayingAudio(false));
    }
  };

  return (
    <div className="space-y-6">

      {/* Profile Selector & Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <h2 className="text-base font-bold text-white">GenAI Daily Routine & Exposure Re-Optimizer</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Tailors daily schedules to escape the morning thermal inversion trap and minimize family carbon & toxic emissions.
            </p>
          </div>

          {/* Voice Narration Button */}
          <button
            onClick={handleToggleVoice}
            disabled={!planResult}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all self-start md:self-auto ${
              isPlayingAudio 
                ? 'bg-amber-500 text-slate-950 animate-pulse' 
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            <span>{isPlayingAudio ? 'Stop Reading' : 'Audio Brief for Family'}</span>
          </button>
        </div>

        {/* Persona Selectors */}
        <div className="mt-5">
          <label className="text-xs font-semibold text-slate-300 block mb-2 uppercase tracking-wider">
            Select Household Persona or Lifestyle Profile:
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {DEFAULT_PROFILES.map((prof, idx) => (
              <button
                key={prof.id}
                onClick={() => {
                  setSelectedProfileIndex(idx);
                  setPlanResult(null);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  selectedProfileIndex === idx
                    ? 'bg-emerald-500/10 border-emerald-500/50 ring-1 ring-emerald-500/30'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">{prof.name}</span>
                  {selectedProfileIndex === idx && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">{prof.housingType}</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {prof.householdMembers.map((m, mIdx) => (
                    <span key={mIdx} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {m.role.split(' ')[0]} ({m.vulnerability})
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Constraints Input & Regenerate */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row gap-3 items-center">
          <input
            type="text"
            placeholder="Add custom constraint (e.g. 'Baby has mild fever', 'Grandpa must walk', 'Commute starts 8:15 AM')..."
            value={customNotes}
            onChange={(e) => setCustomNotes(e.target.value)}
            className="flex-1 w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleGeneratePlan}
            disabled={isGenerating}
            className="w-full sm:w-auto px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/20 transition-all whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Optimizing with Gemini...' : 'Re-Optimize Routine'}</span>
          </button>
        </div>
      </div>

      {/* Plan Results Display */}
      {planResult && (
        <div className="space-y-6">

          {/* Quantified Direct Impact Highlight Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
              <span className="text-[11px] text-slate-400 font-medium block">PM2.5 Lung Dose Slashed</span>
              <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
                -{planResult.quantifiedImpact.pm25DoseReducedUg} µg
              </div>
              <span className="text-[10px] text-slate-500">Alveolar particulate avoided</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
              <span className="text-[11px] text-slate-400 font-medium block">Cigarettes Inhaled Avoided</span>
              <div className="text-xl font-extrabold text-rose-400 font-mono mt-1">
                -{planResult.quantifiedImpact.cigarettesEquivAvoided} cigs
              </div>
              <span className="text-[10px] text-slate-500">Per Berkeley Earth formula</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
              <span className="text-[11px] text-slate-400 font-medium block">Family Carbon Footprint Cut</span>
              <div className="text-xl font-extrabold text-teal-300 font-mono mt-1">
                -{planResult.quantifiedImpact.co2EmissionsSavedKg} kg CO₂
              </div>
              <span className="text-[10px] text-slate-500">Via sustainable transit shifts</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
              <span className="text-[11px] text-slate-400 font-medium block">Family Safety Defense Score</span>
              <div className="text-xl font-extrabold text-amber-300 font-mono mt-1">
                {planResult.quantifiedImpact.compositeSafetyScore}/100
              </div>
              <span className="text-[10px] text-slate-500">Composite resilience rating</span>
            </div>
          </div>

          {/* Executive Summary & Clean Air Window Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/20 rounded-2xl p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
              <h3 className="font-bold text-sm text-emerald-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Executive Smog Defense Briefing</span>
              </h3>
              <div className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 self-start">
                Safe Outdoor Window: {planResult.recommendedCleanWindow}
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {planResult.executiveSummary}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
              <strong className="text-slate-300">Atmospheric Dynamics:</strong> {planResult.inversionAnalysis}
            </div>
          </div>

          {/* Side-by-Side Timeline Transformation */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Reconstructed Routine: Before vs After</span>
              </h3>
              <span className="text-xs text-slate-400">Optimized to bypass ground inversion trapping</span>
            </div>

            <div className="space-y-3">
              {planResult.reconstructedRoutine.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  
                  {/* Time Shift Indicator */}
                  <div className="flex items-center gap-3">
                    <div className="text-xs font-mono font-bold text-slate-400 bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800 min-w-[75px] text-center">
                      {item.optimizedTime}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-400 hidden md:block" />
                    <div>
                      <div className="font-semibold text-xs text-slate-200">{item.action}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{item.shiftReason}</div>
                    </div>
                  </div>

                  {/* Impact Pills */}
                  <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                    <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 text-[11px] font-bold font-mono">
                      -{item.exposureReductionPct}% Exposure
                    </span>
                    <span className="px-2 py-1 rounded bg-teal-500/10 text-teal-300 border border-teal-500/25 text-[11px] font-medium">
                      {item.emissionCut}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Vulnerable Member Medical Alerts */}
          {planResult.familySpecificAlerts && planResult.familySpecificAlerts.length > 0 && (
            <div className="bg-red-950/30 border border-red-500/30 rounded-2xl p-5">
              <h3 className="font-bold text-xs text-rose-300 uppercase tracking-wider flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <span>Targeted Medical Safeguards for Sensitive Family Members</span>
              </h3>
              <div className="space-y-2 mt-2">
                {planResult.familySpecificAlerts.map((alert, idx) => (
                  <div key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-950/60 p-3 rounded-xl border border-red-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0"></span>
                    <span>{alert}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
