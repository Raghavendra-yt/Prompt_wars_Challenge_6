import React, { useState } from 'react';
import { AlertOctagon, Volume2, VolumeX, ShieldAlert, Sun, Info } from 'lucide-react';
import { getAqiCategory } from '../data/cities';
import { speakText, stopSpeaking, isSpeaking } from '../services/audioService';

export default function SmogAlertBanner({ airData, selectedCity }) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const aqi = airData ? airData.usAqi : 150;
  const aqiCat = getAqiCategory(aqi);

  const isSevere = aqi >= 150;

  const handleToggleVoice = () => {
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
    } else {
      const speechText = `Attention residents of ${selectedCity.name}. The current Air Quality Index is ${aqi}, rated as ${aqiCat.label}. Thermal inversion conditions are trapping fine particulate matter near the ground. Avoid outdoor aerobic exercise and unvented kitchen cooking. The safest atmospheric ventilation window today is between 1:30 PM and 3:30 PM. Keep your indoor purifiers active.`;
      setIsPlayingAudio(true);
      speakText(speechText, () => setIsPlayingAudio(false));
    }
  };

  return (
    <div className={`relative border-b overflow-hidden transition-colors ${
      isSevere 
        ? 'bg-gradient-to-r from-red-950/70 via-slate-900 to-amber-950/70 border-red-500/30' 
        : 'bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/50 border-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-xl mt-0.5 sm:mt-0 ${
              isSevere ? 'bg-red-500/20 text-red-400 ring-1 ring-red-500/30 animate-pulse' : 'bg-emerald-500/20 text-emerald-400'
            }`}>
              {isSevere ? <AlertOctagon className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-xs uppercase tracking-wider text-slate-300">
                  {selectedCity.name} Winter Inversion Alert:
                </span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono ${
                  isSevere ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-emerald-500/20 text-emerald-300'
                }`}>
                  {aqiCat.label} ({aqi} AQI)
                </span>
                <span className="text-xs text-slate-400 hidden lg:inline">
                  PM2.5: {airData?.pm25 || 0} µg/m³ ({(airData?.pm25 / 15).toFixed(1)}x WHO 24h limit)
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {selectedCity.winterFactor}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Safe Inversion Window Reminder */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[11px] text-emerald-300">
              <Sun className="w-3.5 h-3.5 text-emerald-400" />
              <span>Safe Air Window: <strong className="font-semibold text-white">1:30 PM - 3:30 PM</strong></span>
            </div>

            {/* Audio Voice Narration */}
            <button
              onClick={handleToggleVoice}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                isPlayingAudio
                  ? 'bg-amber-500 text-slate-950 font-bold animate-pulse'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
              title="Voice advisory for children, seniors & accessibility"
            >
              {isPlayingAudio ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Listen Advisory</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
