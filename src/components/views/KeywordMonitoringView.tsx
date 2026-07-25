import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { Search, TrendingUp, TrendingDown, Minus, Filter, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface KeywordMonitoringViewProps {
  searchQuery: string;
}

export const KeywordMonitoringView: React.FC<KeywordMonitoringViewProps> = ({ searchQuery }) => {
  const { keywords, competitors, selectCompetitor } = useCompetitors();
  const [selectedCompFilter, setSelectedCompFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = keywords.filter(k => {
    const matchesQuery = k.keyword.toLowerCase().includes(query) || k.competitorName.toLowerCase().includes(query);
    const matchesComp = selectedCompFilter === 'all' || k.competitorId === selectedCompFilter;
    return matchesQuery && matchesComp;
  });

  // Prepare chart trend data for rank history visualization
  const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Search className="w-5 h-5 text-emerald-400" />
            Keyword SEO Ranking Intelligence ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track organic SERP rank movements, search volumes, and visibility gains across target market keywords.
          </p>
        </div>

        {/* Competitor Filter */}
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
      </div>

      {/* Main Table Card */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-5">Target Keyword</th>
                <th className="py-3.5 px-4">Competitor</th>
                <th className="py-3.5 px-4 text-center">Previous Rank</th>
                <th className="py-3.5 px-4 text-center">Current Rank</th>
                <th className="py-3.5 px-4 text-center">Position Change</th>
                <th className="py-3.5 px-4 text-center">Search Volume</th>
                <th className="py-3.5 px-5 text-center">6-Month Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.map(item => {
                const chartData = item.rankHistory.map((val, idx) => ({
                  month: months[idx],
                  rank: val
                }));

                return (
                  <tr key={item.id} className="hover:bg-slate-900/50 transition">
                    <td className="py-4 px-5 font-bold text-slate-100 flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Search className="w-3.5 h-3.5" />
                      </span>
                      {item.keyword}
                    </td>

                    <td className="py-4 px-4">
                      <button
                        onClick={() => selectCompetitor(item.competitorId)}
                        className="font-semibold text-blue-400 hover:underline"
                      >
                        {item.competitorName}
                      </button>
                    </td>

                    <td className="py-4 px-4 text-center text-slate-400 font-mono">
                      #{item.previousPosition}
                    </td>

                    <td className="py-4 px-4 text-center font-bold text-slate-100 font-mono text-sm">
                      #{item.currentPosition}
                    </td>

                    <td className="py-4 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                          item.change > 0
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : item.change < 0
                            ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {item.change > 0 ? (
                          <>
                            <TrendingUp className="w-3.5 h-3.5" /> ↑ +{item.change} Pos
                          </>
                        ) : item.change < 0 ? (
                          <>
                            <TrendingDown className="w-3.5 h-3.5" /> ↓ {item.change} Pos
                          </>
                        ) : (
                          <>
                            <Minus className="w-3.5 h-3.5" /> — Stable
                          </>
                        )}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-center text-slate-300 font-mono text-xs">
                      {item.searchVolume}
                    </td>

                    <td className="py-4 px-5 text-center w-36">
                      <div className="h-10 w-32 mx-auto">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <YAxis hide domain={[1, 50]} reversed={true} />
                            <Tooltip
                              contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', fontSize: '10px' }}
                              formatter={(value) => [`Rank #${value}`, 'Position']}
                            />
                            <Line
                              type="monotone"
                              dataKey="rank"
                              stroke={item.change > 0 ? '#10b981' : item.change < 0 ? '#f43f5e' : '#38bdf8'}
                              strokeWidth={2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
