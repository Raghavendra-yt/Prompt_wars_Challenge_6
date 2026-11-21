import React, { useState, useEffect } from 'react';
import { Wind, Key, Search, MapPin, Sparkles, AlertTriangle, ShieldCheck, Flame, Radio, Database } from 'lucide-react';
import { FEATURED_CITIES, getAqiCategory } from '../data/cities';
import { searchCities } from '../services/airQualityApi';
import { checkBackendHealth } from '../services/apiClient';

export default function Navbar({
  selectedCity,
  onSelectCity,
  currentAirData,
  activeTab,
  setActiveTab,
  onOpenApiKeyModal,
  hasApiKey
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isDbActive, setIsDbActive] = useState(false);

  useEffect(() => {
    async function checkHealth() {
      const res = await checkBackendHealth();
      if (res && res.connected) setIsDbActive(true);
    }
    checkHealth();
  }, []);

  const aqiCat = currentAirData ? getAqiCategory(currentAirData.usAqi) : getAqiCategory(120);

  const handleSearchChange = async (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length >= 2) {
      setIsSearching(true);
      const results = await searchCities(val);
      setSearchResults(results);
      setIsSearching(false);
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelectSearched = (item) => {
    onSelectCity({
      name: item.name,
      region: item.region,
      latitude: item.latitude,
      longitude: item.longitude,
      winterFactor: 'Custom user-selected urban micro-climate',
      typicalWinterAqi: currentAirData?.usAqi || 150,
      flag: '📍'
    });
    setSearchQuery('');
    setShowDropdown(false);
  };

  const tabs = [
    { id: 'command', label: 'Smog Radar', icon: Radio },
    { id: 'routine', label: 'Routine Optimizer', icon: Sparkles },
    { id: 'hacks', label: 'Indoor IAQ Lab', icon: ShieldCheck },
    { id: 'vision', label: 'Vision Inspector', icon: AlertTriangle },
    { id: 'alternatives', label: 'Clean Alternatives', icon: Flame },
    { id: 'impact', label: 'Impact Ledger', icon: Wind },
    { id: 'community', label: 'Smog Patrol', icon: MapPin },
    { id: 'prompts', label: 'Judge Evaluation Studio', icon: Key }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/30">
              <Wind className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">AeroGuard<span className="text-emerald-400">.AI</span></span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Challenge 6
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">Urban Smog & IAQ Family Intelligence</p>
            </div>
          </div>

          {/* City Search & Quick Selector */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                aria-label="Search any global city or choose severe smog hotspot"
                placeholder="Search any global city or choose hotspot..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setShowDropdown(true)}
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
            </div>

            {/* Dropdown for City Search & Featured Cities */}
            {showDropdown && (
              <div className="absolute left-0 right-0 mt-1.5 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 z-50 max-h-72 overflow-y-auto">
                {searchResults.length > 0 ? (
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">Search Results</div>
                    {searchResults.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectSearched(item)}
                        className="w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-slate-800 text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="font-medium">{item.name}</span>
                        <span className="text-[11px] text-slate-400">{item.region}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">Featured Severe Smog Hotspots</div>
                    {FEATURED_CITIES.map((c, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          onSelectCity(c);
                          setShowDropdown(false);
                          setSearchQuery('');
                        }}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg hover:bg-slate-800 flex items-center justify-between transition-colors ${selectedCity.name === c.name ? 'bg-emerald-500/10 text-emerald-300 font-semibold' : 'text-slate-300'}`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{c.flag}</span>
                          <span>{c.name}</span>
                        </span>
                        <span className="text-[11px] text-slate-400">{c.region}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Active City & Live AQI Pill */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-medium text-slate-200">{selectedCity.name}</span>
              <span className="text-slate-500">|</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: aqiCat.hex }}></span>
                <span className="font-bold font-mono" style={{ color: aqiCat.hex }}>AQI {currentAirData ? currentAirData.usAqi : '--'}</span>
              </div>
            </div>

            {/* SQLite3 Database Status Pill */}
            <div className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono ${
              isDbActive 
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' 
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`} title="SQLite3 Database & Express Backend Connection Status">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isDbActive ? 'SQLite3 Active' : 'Offline Storage'}</span>
            </div>

            {/* Gemini API Key Trigger */}
            <button
              onClick={onOpenApiKeyModal}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                hasApiKey
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
                  : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-slate-500'
              }`}
              title="Configure Google Gemini API Key"
            >
              <Key className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{hasApiKey ? 'Gemini 2.5 Active' : 'Connect Gemini'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-800/80 scrollbar-none">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.id === 'prompts' && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${isActive ? 'bg-slate-900 text-emerald-400' : 'bg-amber-500/20 text-amber-300'}`}>
                    Judges
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
