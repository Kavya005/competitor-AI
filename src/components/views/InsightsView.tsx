import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { PriorityBadge } from '../common/PriorityBadge';
import { Sparkles, Filter, BrainCircuit, CheckCircle, Lightbulb, HelpCircle, Target } from 'lucide-react';
import { MonitoringCategory } from '../../types';

interface InsightsViewProps {
  searchQuery: string;
  onOpenApiKeyModal: () => void;
}

export const InsightsView: React.FC<InsightsViewProps> = ({ searchQuery, onOpenApiKeyModal }) => {
  const { insights, competitors, apiKey, generateCustomInsight, selectCompetitor } = useCompetitors();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = insights.filter(ins => {
    const matchesQuery =
      ins.title.toLowerCase().includes(query) ||
      ins.competitorName.toLowerCase().includes(query) ||
      ins.whatHappened.toLowerCase().includes(query) ||
      ins.recommendedAction.toLowerCase().includes(query);

    const matchesCat = selectedCategory === 'all' || ins.category === selectedCategory;
    const matchesPrio = selectedPriority === 'all' || ins.priority === selectedPriority;

    return matchesQuery && matchesCat && matchesPrio;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-900/90 to-blue-950/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 bg-purple-500/20 text-purple-300 text-[11px] font-bold uppercase tracking-wider rounded-full border border-purple-500/30">
              Strategic AI Decision Support
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
              Engine Status: <strong className={apiKey ? 'text-purple-400' : 'text-slate-300'}>{apiKey ? 'Google Gemini 1.5 Flash' : 'Deterministic Heuristic Rule Engine'}</strong>
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-2 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Actionable Competitor Insights ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Synthesized intelligence strictly derived from the 5 core monitoring areas (Website, Keywords, Social Media, Pricing, Advertising).
          </p>
        </div>

        <button
          onClick={onOpenApiKeyModal}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-600/20 flex items-center gap-1.5 transition shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          {apiKey ? 'Manage Gemini Key' : 'Configure Gemini API Key'}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 font-semibold">Category:</span>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="all">All 5 Core Areas</option>
              <option value="Website">Website</option>
              <option value="Keywords">Keywords</option>
              <option value="Social Media">Social Media</option>
              <option value="Pricing">Pricing</option>
              <option value="Advertising">Advertising</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Priority:</span>
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
            >
              <option value="all">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>
        </div>

        <span className="text-xs text-slate-400">
          Showing <strong>{filtered.length}</strong> synthesized insights
        </span>
      </div>

      {/* Insights Cards List */}
      <div className="space-y-6">
        {filtered.map(ins => (
          <div
            key={ins.id}
            className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition relative overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => selectCompetitor(ins.competitorId)}
                  className="text-base font-extrabold text-slate-100 hover:text-blue-400 transition"
                >
                  {ins.competitorName}
                </button>
                <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold rounded-full">
                  {ins.category}
                </span>
                <PriorityBadge priority={ins.priority} size="sm" />
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  {ins.source === 'ai_gemini' ? (
                    <span className="text-purple-400 flex items-center gap-1 font-bold">
                      <Sparkles className="w-3 h-3" /> Gemini AI Powered
                    </span>
                  ) : (
                    <span className="text-slate-400">Rule Engine Generated</span>
                  )}
                </span>
                <span>• {ins.date}</span>
              </div>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-slate-100">
              {ins.title}
            </h3>

            {/* Strictly Formatted 3-Part Answer Grid (Requirement #6) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              
              {/* 1. What Happened? */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-1.5 text-blue-400 font-bold uppercase text-[11px] tracking-wider">
                  <HelpCircle className="w-4 h-4 text-blue-400" />
                  What Happened?
                </div>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {ins.whatHappened}
                </p>
              </div>

              {/* 2. Why Does It Matter? */}
              <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase text-[11px] tracking-wider">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Why Does It Matter?
                </div>
                <p className="text-amber-200/90 leading-relaxed text-xs">
                  {ins.whyItMatters}
                </p>
              </div>

              {/* 3. Recommended Action */}
              <div className="bg-emerald-950/20 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase text-[11px] tracking-wider">
                  <Target className="w-4 h-4 text-emerald-400" />
                  Recommended Action
                </div>
                <p className="text-emerald-300 font-medium leading-relaxed text-xs">
                  {ins.recommendedAction}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
