import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { Megaphone, ExternalLink, Filter, Sparkles, Flame, MousePointerClick, Gift } from 'lucide-react';

interface AdvertisingViewProps {
  searchQuery: string;
}

export const AdvertisingView: React.FC<AdvertisingViewProps> = ({ searchQuery }) => {
  const { adCampaigns, competitors, selectCompetitor } = useCompetitors();
  const [selectedCompFilter, setSelectedCompFilter] = useState<string>('all');
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = adCampaigns.filter(ad => {
    const matchesQuery =
      ad.competitorName.toLowerCase().includes(query) ||
      ad.campaignTheme.toLowerCase().includes(query) ||
      ad.mainMessage.toLowerCase().includes(query) ||
      ad.callToAction.toLowerCase().includes(query);

    const matchesComp = selectedCompFilter === 'all' || ad.competitorId === selectedCompFilter;
    const matchesPlatform = selectedPlatformFilter === 'all' || ad.platform === selectedPlatformFilter;

    return matchesQuery && matchesComp && matchesPlatform;
  });

  // Calculate recurring themes
  const recurringThemes = Array.from(new Set(adCampaigns.map(a => a.campaignTheme)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-purple-400" />
            Advertising Campaign & Ad Copy Surveillance ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor active search & social ad creatives, promotional offers, value claims, and CTAs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedCompFilter}
              onChange={e => setSelectedCompFilter(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">All Competitors</option>
              {competitors.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs">
            <select
              value={selectedPlatformFilter}
              onChange={e => setSelectedPlatformFilter(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">All Ad Networks</option>
              <option value="Google Ads">Google Ads</option>
              <option value="Meta Ads">Meta Ads</option>
              <option value="LinkedIn Ads">LinkedIn Ads</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recurring Ad Themes Summary Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-purple-500/20 bg-purple-950/10 space-y-2">
        <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
          <Flame className="w-4 h-4 text-purple-400" /> Recurring Market Ad Themes Detected:
        </span>
        <div className="flex flex-wrap gap-2">
          {recurringThemes.map((theme, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-purple-500/15 text-purple-300 text-xs font-semibold rounded-xl border border-purple-500/30"
            >
              🔥 "{theme}"
            </span>
          ))}
        </div>
      </div>

      {/* Ad Campaign Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(ad => (
          <div
            key={ad.id}
            className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition"
          >
            {/* Top info */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <button
                  onClick={() => selectCompetitor(ad.competitorId)}
                  className="text-base font-bold text-slate-100 hover:text-blue-400 transition"
                >
                  {ad.competitorName}
                </button>
                <span className="ml-2 text-xs font-semibold text-purple-400 px-2.5 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded-full">
                  {ad.platform}
                </span>
              </div>
              {ad.isTrending && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  <Flame className="w-3 h-3" /> Scaling Ad
                </span>
              )}
            </div>

            {/* Campaign Title & Product */}
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Campaign Theme:
              </span>
              <h3 className="text-sm font-extrabold text-slate-100 mt-0.5">
                "{ad.campaignTheme}"
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Promoted Product: <strong className="text-slate-300">{ad.productPromoted}</strong></p>
            </div>

            {/* Simulated Ad Preview Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
              <span className="text-[10px] text-slate-500 font-mono block">Ad Copy Preview</span>
              <p className="text-xs text-slate-200 font-medium leading-relaxed italic">
                "{ad.mainMessage}"
              </p>
              <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" /> Offer: {ad.offer}
                </span>
                <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/40 text-blue-400 font-bold rounded-lg flex items-center gap-1 text-xs">
                  <MousePointerClick className="w-3 h-3" /> {ad.callToAction}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1">
              <span>Date Detected: {ad.dateDetected}</span>
              <span>Network Status: Monitored</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
