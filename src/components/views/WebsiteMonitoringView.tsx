import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { PriorityBadge } from '../common/PriorityBadge';
import { Globe, ExternalLink, Filter, Sparkles, FileText, ArrowRight } from 'lucide-react';

interface WebsiteMonitoringViewProps {
  searchQuery: string;
}

export const WebsiteMonitoringView: React.FC<WebsiteMonitoringViewProps> = ({ searchQuery }) => {
  const { websiteChanges, competitors, generateCustomInsight, selectCompetitor } = useCompetitors();
  const [selectedCompFilter, setSelectedCompFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();

  const filtered = websiteChanges.filter(item => {
    const matchesQuery =
      item.competitorName.toLowerCase().includes(query) ||
      item.pageUrl.toLowerCase().includes(query) ||
      item.currentContent.toLowerCase().includes(query) ||
      item.changeType.toLowerCase().includes(query);

    const matchesComp = selectedCompFilter === 'all' || item.competitorId === selectedCompFilter;
    const matchesType = selectedTypeFilter === 'all' || item.changeType === selectedTypeFilter;

    return matchesQuery && matchesComp && matchesType;
  });

  const changeTypes = Array.from(new Set(websiteChanges.map(w => w.changeType)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-400" />
            Website Content & Feature Monitoring ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Automated DOM content diffs, new product features, blog releases, and pricing page modifications.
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
              value={selectedTypeFilter}
              onChange={e => setSelectedTypeFilter(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="all">All Change Types</option>
              {changeTypes.map((t, idx) => (
                <option key={idx} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Website Changes Cards */}
      <div className="space-y-4">
        {filtered.map(change => (
          <div
            key={change.id}
            className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition"
          >
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <span
                  onClick={() => selectCompetitor(change.competitorId)}
                  className="text-sm font-extrabold text-blue-400 hover:underline cursor-pointer"
                >
                  {change.competitorName}
                </span>
                <span className="px-2.5 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold rounded-full">
                  {change.changeType}
                </span>
                <PriorityBadge priority={change.priority} size="sm" />
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>Detected: <strong className="text-slate-200">{change.dateDetected}</strong></span>
                <a
                  href={change.pageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:underline flex items-center gap-1 font-medium"
                >
                  View Page <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Content Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Previous Content */}
              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800/80 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                  Previous Content / State
                </span>
                <p className="text-slate-400 font-mono text-[11px] leading-relaxed">
                  {change.previousContent}
                </p>
              </div>

              {/* Current Content */}
              <div className="bg-blue-950/20 p-4 rounded-xl border border-blue-500/30 space-y-1">
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider block">
                  Current Detected Content
                </span>
                <p className="text-slate-200 font-mono text-[11px] leading-relaxed">
                  {change.currentContent}
                </p>
              </div>
            </div>

            {/* Quick Action Bar */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500 text-[11px]">URL: {change.pageUrl}</span>
              <button
                onClick={() =>
                  generateCustomInsight({
                    competitorName: change.competitorName,
                    category: 'Website',
                    changeTitle: `${change.changeType} on ${change.competitorName}`,
                    changeDetails: change.currentContent,
                    previousValue: change.previousContent,
                    currentValue: change.currentContent
                  })
                }
                className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 bg-purple-500/10 hover:bg-purple-500/20 px-3 py-1.5 rounded-xl border border-purple-500/20 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Generate AI Insight
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
