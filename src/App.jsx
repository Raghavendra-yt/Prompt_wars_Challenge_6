import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SmogAlertBanner from './components/SmogAlertBanner';
import AqiOverview from './components/AqiOverview';
import RoutineOptimizer from './components/RoutineOptimizer';
import IndoorHacksLab from './components/IndoorHacksLab';
import VisionInspector from './components/VisionInspector';
import SustainableAlternatives from './components/SustainableAlternatives';
import DirectImpactLedger from './components/DirectImpactLedger';
import CommunitySmogPatrol from './components/CommunitySmogPatrol';
import PromptEngineeringStudio from './components/PromptEngineeringStudio';
import ApiKeyModal from './components/ApiKeyModal';

import { FEATURED_CITIES } from './data/cities';
import { fetchAirQuality } from './services/airQualityApi';
import { getStoredApiKey } from './services/geminiApi';

export default function App() {
  const [selectedCity, setSelectedCity] = useState(FEATURED_CITIES[0]); // Default to New Delhi
  const [airData, setAirData] = useState(null);
  const [isLoadingAir, setIsLoadingAir] = useState(true);
  const [activeTab, setActiveTab] = useState('command');
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(!!getStoredApiKey());

  // Load live atmospheric telemetry whenever selected city changes
  useEffect(() => {
    let isCancelled = false;
    async function loadTelemetry() {
      setIsLoadingAir(true);
      try {
        const data = await fetchAirQuality(selectedCity.latitude, selectedCity.longitude);
        if (!isCancelled) {
          setAirData(data);
        }
      } catch (err) {
        console.error('Failed to load air telemetry:', err);
      } finally {
        if (!isCancelled) setIsLoadingAir(false);
      }
    }
    loadTelemetry();

    return () => {
      isCancelled = true;
    };
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        currentAirData={airData}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        hasApiKey={hasApiKey}
      />

      {/* Emergency Thermal Inversion Banner */}
      <SmogAlertBanner
        airData={airData}
        selectedCity={selectedCity}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {isLoadingAir && !airData ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-xs text-slate-400 font-mono">Fetching real-time atmospheric telemetry from Open-Meteo...</p>
          </div>
        ) : (
          <div>
            {activeTab === 'command' && (
              <AqiOverview
                airData={airData}
                selectedCity={selectedCity}
                onNavigateToRoutine={() => setActiveTab('routine')}
              />
            )}

            {activeTab === 'routine' && (
              <RoutineOptimizer
                airData={airData}
                selectedCity={selectedCity}
                hasApiKey={hasApiKey}
              />
            )}

            {activeTab === 'hacks' && (
              <IndoorHacksLab
                airData={airData}
              />
            )}

            {activeTab === 'vision' && (
              <VisionInspector
                hasApiKey={hasApiKey}
              />
            )}

            {activeTab === 'alternatives' && (
              <SustainableAlternatives />
            )}

            {activeTab === 'impact' && (
              <DirectImpactLedger
                airData={airData}
                selectedCity={selectedCity}
              />
            )}

            {activeTab === 'community' && (
              <CommunitySmogPatrol
                selectedCity={selectedCity}
              />
            )}

            {activeTab === 'prompts' && (
              <PromptEngineeringStudio
                hasApiKey={hasApiKey}
              />
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-300">AeroGuard AI</span>
            <span>•</span>
            <span>Hack2skill × Google "PromptWars" Challenge 6 Contender</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Powered by Google Gemini 2.5</span>
            <span>•</span>
            <span>Live Open-Meteo Air Quality Telemetry</span>
            <span>•</span>
            <span>Berkeley Earth Impact Science</span>
          </div>
        </div>
      </footer>

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onKeySaved={(hasKey) => setHasApiKey(hasKey)}
      />

    </div>
  );
}
