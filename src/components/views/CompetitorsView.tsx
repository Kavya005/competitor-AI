import React from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { Building2, Globe, DollarSign, Share2, Tag, Plus, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';

interface CompetitorsViewProps {
  onOpenAddModal: () => void;
  searchQuery: string;
}

export const CompetitorsView: React.FC<CompetitorsViewProps> = ({ onOpenAddModal, searchQuery }) => {
  const { competitors, selectCompetitor } = useCompetitors();

  const query = searchQuery.toLowerCase();
  const filtered = competitors.filter(
    c => c.name.toLowerCase().includes(query) || c.websiteUrl.toLowerCase().includes(query) || c.keywords.some(k => k.toLowerCase().includes(query))
  );

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-400" />
            Tracked Competitors ({competitors.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manually added competitor company profiles and integrated digital marketing channels.
          </p>
        </div>
        <button
          onClick={onOpenAddModal}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" />
          Add Competitor
        </button>
      </div>

      {/* Competitors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(comp => (
          <div
            key={comp.id}
            onClick={() => selectCompetitor(comp.id)}
            className="glass-panel glass-panel-hover rounded-2xl p-6 border border-slate-800 flex flex-col justify-between cursor-pointer transition group"
          >
            <div>
              {/* Card Top Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-blue-400 font-bold text-base group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition">
                    {comp.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-blue-400 transition">
                      {comp.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-2.5 h-2.5" /> Monitored
                      </span>
                      {comp.isDemo && (
                        <span className="text-[10px] text-slate-500 bg-slate-800/80 px-1.5 py-0.5 rounded">
                          Sample Data
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* URLs Section */}
              <div className="space-y-2 text-xs my-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                    <Globe className="w-3.5 h-3.5 text-blue-400" /> Website
                  </span>
                  <a
                    href={comp.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="text-blue-400 hover:underline flex items-center gap-1 text-[11px] max-w-[180px] truncate"
                  >
                    {comp.websiteUrl.replace('https://', '')} <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                {comp.pricingPageUrl && (
                  <div className="flex items-center justify-between border-t border-slate-800/60 pt-2">
                    <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400" /> Pricing URL
                    </span>
                    <a
                      href={comp.pricingPageUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="text-amber-400 hover:underline text-[11px] max-w-[180px] truncate"
                    >
                      {comp.pricingPageUrl.replace('https://', '')}
                    </a>
                  </div>
                )}
              </div>

              {/* Keywords Monitored Tags */}
              <div className="mb-4">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center gap-1 mb-2">
                  <Tag className="w-3 h-3 text-purple-400" /> Tracked Keywords
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {comp.keywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 text-[10px] rounded-lg font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Status Summary Bar */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">
                Added: <strong className="text-slate-300">{comp.createdAt}</strong>
              </span>
              <span className="text-blue-400 group-hover:translate-x-1 font-semibold flex items-center gap-1 text-xs transition-transform">
                Open Details <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
