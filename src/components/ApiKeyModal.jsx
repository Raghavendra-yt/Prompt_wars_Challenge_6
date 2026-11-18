import React, { useState } from 'react';
import { Key, X, ExternalLink, Check, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { getStoredApiKey, setStoredApiKey } from '../services/geminiApi';

export default function ApiKeyModal({ isOpen, onClose, onKeySaved }) {
  const [keyInput, setKeyInput] = useState(getStoredApiKey());
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setStoredApiKey(keyInput.trim());
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onKeySaved(!!keyInput.trim());
      onClose();
    }, 800);
  };

  const handleClear = () => {
    setKeyInput('');
    setStoredApiKey('');
    onKeySaved(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-white">Google Gemini API Key</h3>
            <p className="text-xs text-slate-400">Unlock live generative reasoning & vision inspection</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Enter your Google AI Studio API key to power live Gemini 2.5 Flash responses and real-time multimodal image analysis.
          </p>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Your key is stored securely in your local browser storage (<code className="text-slate-300 font-mono">localStorage</code>) and is never transmitted to any third-party server.
            </span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Gemini API Key:</label>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-medium"
            >
              <span>Get a free key from Google AI Studio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {keyInput && (
              <button
                onClick={handleClear}
                className="text-slate-400 hover:text-rose-400 text-xs transition-colors"
              >
                Clear Key
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Continue without Key
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              {savedSuccess ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              <span>{savedSuccess ? 'Key Saved!' : 'Save & Activate'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
