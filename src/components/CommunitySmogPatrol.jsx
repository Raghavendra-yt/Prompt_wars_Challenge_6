import React, { useState } from 'react';
import { Users, AlertTriangle, MapPin, Plus, CheckCircle, ShieldAlert, Heart, Flame, Wind } from 'lucide-react';

const INITIAL_COMMUNITY_REPORTS = [
  {
    id: 1,
    neighborhood: 'South Extension, Sector 4',
    type: 'Open Waste Leaf Burning',
    severity: 'High',
    time: '25 mins ago',
    details: 'Security guards burning dry leaves and plastic scrap behind market complex. Heavy black smoke spreading.',
    upvotes: 18,
    status: 'Notified Ward Officer'
  },
  {
    id: 2,
    neighborhood: 'Gulberg III, Main Boulevard',
    type: 'Diesel Generator Black Smoke',
    severity: 'Severe',
    time: '1 hour ago',
    details: 'Unregulated commercial backup generator operating with faulty exhaust, venting at street sidewalk level.',
    upvotes: 34,
    status: 'Action In Progress'
  },
  {
    id: 3,
    neighborhood: 'Liberty Chowk Community Center',
    type: 'Community DIY Purifier Workshop',
    severity: 'Positive Action',
    time: '3 hours ago',
    details: 'Neighbors assembled 14 Corsi-Rosenthal boxes for the local primary school classrooms! Clean air achieved.',
    upvotes: 56,
    status: 'Community Win'
  }
];

export default function CommunitySmogPatrol({ selectedCity }) {
  const [reports, setReports] = useState(INITIAL_COMMUNITY_REPORTS);
  const [showForm, setShowForm] = useState(false);
  const [neighborhood, setNeighborhood] = useState('');
  const [type, setType] = useState('Open Waste Leaf Burning');
  const [details, setDetails] = useState('');
  const [severity, setSeverity] = useState('High');

  const handleSubmitReport = (e) => {
    e.preventDefault();
    if (!neighborhood || !details) return;

    const newReport = {
      id: Date.now(),
      neighborhood,
      type,
      severity,
      time: 'Just now',
      details,
      upvotes: 1,
      status: 'Reported to Community Patrol'
    };

    setReports([newReport, ...reports]);
    setNeighborhood('');
    setDetails('');
    setShowForm(false);
  };

  const handleUpvote = (id) => {
    setReports(reports.map(r => r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r));
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Community Smog Patrol & Collective Action</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Crowd-sourced pollution incident reporting, emergency mutual aid, and neighborhood clean-air defense in {selectedCity.name}.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs shadow-md shadow-orange-500/20 transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Report Smog Hotspot</span>
          </button>
        </div>
      </div>

      {/* Collective Impact Tally Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <span className="text-[11px] text-slate-400 font-medium">Collective CO2 Cut</span>
          <div className="text-xl font-extrabold text-teal-400 font-mono mt-0.5">4,820 kg</div>
          <span className="text-[10px] text-slate-500">From 1,240 community members</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <span className="text-[11px] text-slate-400 font-medium">DIY Purifiers Built</span>
          <div className="text-xl font-extrabold text-emerald-400 font-mono mt-0.5">342 Units</div>
          <span className="text-[10px] text-slate-500">Protecting ~1,400 children & elders</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <span className="text-[11px] text-slate-400 font-medium">Incidents Neutralized</span>
          <div className="text-xl font-extrabold text-orange-400 font-mono mt-0.5">89 Fires</div>
          <span className="text-[10px] text-slate-500">Extinguished via rapid reporting</span>
        </div>
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
          <span className="text-[11px] text-slate-400 font-medium">Community Cigarettes Avoided</span>
          <div className="text-xl font-extrabold text-rose-400 font-mono mt-0.5">38,500+</div>
          <span className="text-[10px] text-slate-500">Lung toxic equivalent spared</span>
        </div>
      </div>

      {/* Incident Reporting Form (Collapsible) */}
      {showForm && (
        <form onSubmit={handleSubmitReport} className="bg-slate-900 border border-orange-500/30 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="font-bold text-xs uppercase tracking-wider text-orange-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Log a Local Smog Hotspot or Waste Fire</span>
            </h3>
            <button type="button" onClick={() => setShowForm(false)} className="text-xs text-slate-400 hover:text-slate-200">
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-300 font-medium block mb-1">Neighborhood / Landmark:</label>
              <input
                type="text"
                required
                placeholder="e.g. Ring Road Junction, Phase 2"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-medium block mb-1">Pollution Category:</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option>Open Waste Leaf Burning</option>
                <option>Diesel Generator Soot Plume</option>
                <option>Construction Dust Uncovered</option>
                <option>Commercial Wood Fireplace</option>
                <option>Community DIY Purifier Win</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-300 font-medium block mb-1">Severity:</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-orange-500"
              >
                <option>Moderate</option>
                <option>High</option>
                <option>Severe</option>
                <option>Positive Action</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">Incident Details & Immediate Hazard:</label>
            <textarea
              required
              rows={2}
              placeholder="Describe smoke color, wind direction, proximity to residential apartments or schools..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs shadow-md transition-all"
          >
            Publish Live Hotspot Alert
          </button>
        </form>
      )}

      {/* Community Feed List */}
      <div className="space-y-3">
        {reports.map((report) => (
          <div key={report.id} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl mt-0.5 ${
                report.severity === 'Positive Action' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {report.severity === 'Positive Action' ? <CheckCircle className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-xs text-white">{report.neighborhood}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">{report.type}</span>
                  <span className="text-[10px] text-slate-500">• {report.time}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{report.details}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-end md:self-center shrink-0">
              <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                report.severity === 'Positive Action' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-orange-500/10 text-orange-300'
              }`}>
                {report.status}
              </span>
              <button
                onClick={() => handleUpvote(report.id)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
                title="Verify or endorse report"
              >
                <span>▲</span>
                <span>{report.upvotes}</span>
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
