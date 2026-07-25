import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { DollarSign, ArrowDownRight, ArrowUpRight, Plus, Filter, Tag, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PricingViewProps {
  searchQuery: string;
}

export const PricingView: React.FC<PricingViewProps> = ({ searchQuery }) => {
  const { pricingChanges, competitors, selectCompetitor } = useCompetitors();
  const [selectedCompFilter, setSelectedCompFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = pricingChanges.filter(p => {
    const matchesQuery =
      p.competitorName.toLowerCase().includes(query) ||
      p.product.toLowerCase().includes(query) ||
      p.planName.toLowerCase().includes(query);
    const matchesComp = selectedCompFilter === 'all' || p.competitorId === selectedCompFilter;
    return matchesQuery && matchesComp;
  });

  // Chart comparison data
  const chartData = filtered.map(p => ({
    name: `${p.competitorName} (${p.planName})`,
    price: parseInt(p.currentPrice.replace(/[^0-9]/g, '')) || 49,
    changePct: p.percentChange
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            Pricing Strategy & Tier Monitoring ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Detect price drops, plan restructuring, new tier releases, and enterprise promotional discounts.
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

      {/* Plan Price Visual Comparison Chart */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Active Plan Price Comparison ($ / month)
        </h3>
        <div className="h-44 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} tickFormatter={(val) => `$${val}`} />
              <Tooltip
                contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', fontSize: '11px' }}
                formatter={(val) => [`$${val}/mo`, 'Price']}
              />
              <Bar dataKey="price" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.changePct < 0 ? '#10b981' : entry.changePct > 0 ? '#f43f5e' : '#0284c7'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pricing Changes Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-5">Competitor</th>
                <th className="py-3.5 px-4">Product / Solution</th>
                <th className="py-3.5 px-4">Plan Name</th>
                <th className="py-3.5 px-4 text-center">Previous Price</th>
                <th className="py-3.5 px-4 text-center">Current Price</th>
                <th className="py-3.5 px-4 text-center">Percentage Change</th>
                <th className="py-3.5 px-5 text-right">Date Detected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-slate-900/50 transition">
                  <td className="py-4 px-5">
                    <button
                      onClick={() => selectCompetitor(item.competitorId)}
                      className="font-bold text-blue-400 hover:underline"
                    >
                      {item.competitorName}
                    </button>
                  </td>

                  <td className="py-4 px-4 font-semibold text-slate-200">
                    {item.product}
                  </td>

                  <td className="py-4 px-4 text-slate-300 font-medium">
                    {item.planName}
                  </td>

                  <td className="py-4 px-4 text-center text-slate-400 line-through font-mono">
                    {item.previousPrice}
                  </td>

                  <td className="py-4 px-4 text-center font-bold text-slate-100 font-mono text-sm">
                    {item.currentPrice}
                  </td>

                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.percentChange < 0
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : item.percentChange > 0
                          ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                          : 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      {item.percentChange < 0 ? (
                        <>
                          <ArrowDownRight className="w-3.5 h-3.5" /> {item.percentChange}% Price Drop
                        </>
                      ) : item.percentChange > 0 ? (
                        <>
                          <ArrowUpRight className="w-3.5 h-3.5" /> +{item.percentChange}% Increase
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" /> New Tier Released
                        </>
                      )}
                    </span>
                  </td>

                  <td className="py-4 px-5 text-right text-slate-400 font-mono text-[11px]">
                    {item.dateDetected}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
