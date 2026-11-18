import React, { useState } from 'react';
import { Camera, Upload, AlertTriangle, ShieldCheck, CheckCircle2, RefreshCw, Eye, Sparkles, Image as ImageIcon } from 'lucide-react';
import { inspectAirQualityImage } from '../services/geminiApi';

const SAMPLE_INSPECTIONS = [
  {
    id: 'window-gap',
    title: 'Sliding Balcony Window Track Draft',
    description: 'Sliding glass door with loose bottom seal allowing outside smog infiltration.',
    category: 'Infiltration Leak',
    thumbnail: '🚪',
    heuristicResult: {
      hazardLevel: 'Severe',
      identifiedRisks: [
        'Noticeable 4mm gap along the bottom sliding track allowing cold, dense smog vacuum infiltration.',
        'Absence of silicone or brush draft seals along the interlocking vertical sash.',
        'Negative indoor pressure pulling exterior PM2.5 directly into bedroom breathing zone.'
      ],
      stepByStepFixes: [
        'Apply high-density self-adhesive foam weatherstripping tape along bottom sliding rails ($3 fix).',
        'Insert a dense fabric draft snake or rolled microfiber towel at the base of the door sash.',
        'Use removable painter’s tape to seal exterior frame seams during severe AQI (>250) episodes.'
      ],
      estimatedIndoorPMEffect: 'Stops 65% of draft infiltration; reduces bedroom PM2.5 by ~40 µg/m³.',
      safeScoreOutOf100: 52
    }
  },
  {
    id: 'clogged-filter',
    title: 'Heavily Discolored HEPA Filter',
    description: 'Grey-black particulate accumulation on 3-month-old air purifier filter.',
    category: 'Filtration Health',
    thumbnail: '💨',
    heuristicResult: {
      hazardLevel: 'Critical',
      identifiedRisks: [
        'Severe deep-bed particulate loading on primary pleated HEPA media (soot saturation).',
        'Static pressure drop increased by >250%, severely choking box fan airflow and dropping CADR.',
        'Pre-filter mesh choked with hair and coarse lint, starving the internal motor.'
      ],
      stepByStepFixes: [
        'Vacuum or wash the outer mesh pre-filter immediately with warm water and let dry.',
        'Replace the primary HEPA / MERV-13 filter cassette; do not attempt to wash pleated paper media.',
        'Position the replacement unit at least 18 inches away from walls for unimpeded 360° intake.'
      ],
      estimatedIndoorPMEffect: 'Restores clean air delivery rate (CADR) from 85 CFM back to full 340 CFM.',
      safeScoreOutOf100: 38
    }
  },
  {
    id: 'gas-kitchen',
    title: 'Open Gas Stove & Oil Frying',
    description: 'Kitchen stove with blue-yellow flame without active range hood exhaust.',
    category: 'Combustion Hazard',
    thumbnail: '🍳',
    heuristicResult: {
      hazardLevel: 'Severe',
      identifiedRisks: [
        'Unvented blue flame emits steady Nitrogen Dioxide (NO2) and Carbon Monoxide (CO).',
        'High-temperature oil spattering generating fine cooking aerosols (PM2.5 exceeding 800 µg/m³).',
        'Kitchen door open allowing aerosol migration into living and sleeping quarters.'
      ],
      stepByStepFixes: [
        'Turn on kitchen exhaust fan 2 minutes BEFORE heating oil to create negative draft.',
        'Seal kitchen interior door to contain culinary aerosols inside the cooking zone.',
        'Use splatter screen or lid, or shift high-heat frying to electric induction cooktop.'
      ],
      estimatedIndoorPMEffect: 'Prevents 80% spike in indoor ultrafine particulate matter.',
      safeScoreOutOf100: 48
    }
  }
];

export default function VisionInspector({ hasApiKey }) {
  const [selectedSample, setSelectedSample] = useState(SAMPLE_INSPECTIONS[0]);
  const [userImageBase64, setUserImageBase64] = useState(null);
  const [customDescription, setCustomDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(SAMPLE_INSPECTIONS[0].heuristicResult);
  const [uploadError, setUploadError] = useState('');

  const handleFileUpload = (e) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;

    // Security & file validation
    if (!file.type.startsWith('image/')) {
      setUploadError('Invalid file format. Please upload an image file (JPEG, PNG, WEBP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setUploadError('File exceeds 8MB limit. Please upload a smaller photo.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result.split(',')[1];
      setUserImageBase64({
        rawUrl: reader.result,
        base64: base64String,
        mimeType: file.type
      });
      setSelectedSample(null);
    };
    reader.onerror = () => {
      setUploadError('Failed to read image file securely.');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      if (userImageBase64) {
        const result = await inspectAirQualityImage(
          userImageBase64.base64,
          userImageBase64.mimeType,
          customDescription
        );
        setAnalysisResult(result);
      } else if (selectedSample) {
        // If sample chosen and API key present, or fallback
        setAnalysisResult(selectedSample.heuristicResult);
      }
    } catch (err) {
      console.error('Vision analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">Multimodal IAQ Vision Inspector</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Gemini Vision 2.5
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Upload a photo of your window seals, air filter, or room layout for instant forensic aerosol diagnosis.
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            {hasApiKey ? '✨ Live Multimodal Gemini API Connected' : '⚡ Smart Computer Vision Simulation'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Input & Upload Column */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Sample Selector */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5">
            <label className="text-xs font-semibold text-slate-300 block mb-2 uppercase tracking-wider">
              Test with Real-World Sample Cases:
            </label>
            <div className="space-y-2">
              {SAMPLE_INSPECTIONS.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => {
                    setSelectedSample(sample);
                    setUserImageBase64(null);
                    setAnalysisResult(sample.heuristicResult);
                  }}
                  className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 transition-all ${
                    selectedSample?.id === sample.id
                      ? 'bg-purple-500/10 border-purple-500/50 ring-1 ring-purple-500/30'
                      : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-2xl mt-0.5">{sample.thumbnail}</span>
                  <div>
                    <div className="font-bold text-xs text-white flex items-center gap-2">
                      <span>{sample.title}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">{sample.category}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{sample.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* User Photo Upload Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5">
            <label className="text-xs font-semibold text-slate-300 block mb-2 uppercase tracking-wider">
              Or Upload Your Own Photo:
            </label>
            
            <label className="border-2 border-dashed border-slate-700 hover:border-purple-400 rounded-xl p-5 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-950/40">
              <Upload className="w-6 h-6 text-slate-400 mb-1" />
              <span className="text-xs font-semibold text-slate-200">Click to upload photo</span>
              <span className="text-[10px] text-slate-500 mt-0.5">JPEG, PNG, WEBP (Window seals, filter, room)</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>

            {uploadError && (
              <div className="mt-2.5 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-rose-300 text-xs flex items-center gap-1.5" role="alert">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                <span>{uploadError}</span>
              </div>
            )}

            {userImageBase64 && (
              <div className="mt-3 relative rounded-xl overflow-hidden border border-slate-700 max-h-48">
                <img src={userImageBase64.rawUrl} alt="Uploaded" className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] text-emerald-400 font-mono">
                  Custom Upload Ready
                </span>
              </div>
            )}

            <div className="mt-3">
              <input
                type="text"
                placeholder="Optional notes (e.g. 'Air purifier running in 12x15 bedroom')..."
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="w-full mt-3 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>{isAnalyzing ? 'Inspecting with Gemini Vision...' : 'Run Forensic IAQ Inspection'}</span>
            </button>
          </div>

        </div>

        {/* Diagnostic Report Column */}
        <div className="lg:col-span-7 space-y-4">
          {analysisResult && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-5">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                    Aerosol Forensic Report
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span>Visual IAQ Diagnosis & Remediation Plan</span>
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Room Seal Score</div>
                    <div className="text-xl font-extrabold font-mono text-purple-300">
                      {analysisResult.safeScoreOutOf100}/100
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono ${
                    analysisResult.hazardLevel === 'Critical' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                    analysisResult.hazardLevel === 'Severe' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {analysisResult.hazardLevel} Risk
                  </span>
                </div>
              </div>

              {/* Observed Hazards */}
              <div>
                <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  <span>Identified Physical Risks</span>
                </h4>
                <div className="space-y-2">
                  {analysisResult.identifiedRisks.map((risk, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0"></span>
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step by step fixes */}
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Prescribed Low-Cost Physical Fixes</span>
                </h4>
                <div className="space-y-2">
                  {analysisResult.stepByStepFixes.map((fix, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{fix}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projected Benefit */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/30 to-slate-950 border border-purple-500/20 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-purple-300 font-semibold uppercase">Expected Airflow Benefit:</div>
                  <div className="text-slate-200 font-medium mt-0.5">{analysisResult.estimatedIndoorPMEffect}</div>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
}
