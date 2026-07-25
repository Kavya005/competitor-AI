import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { PriorityBadge } from '../common/PriorityBadge';
import { Bell, Filter, CheckCircle2, CheckCheck, Trash2, ArrowRight } from 'lucide-react';
import { AlertPriority, MonitoringCategory } from '../../types';

interface AlertsViewProps {
  searchQuery: string;
  onNavigate: (tab: string) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ searchQuery, onNavigate }) => {
  const { alerts, competitors, markAlertRead, markAllAlertsRead, selectCompetitor } = useCompetitors();
  const [selectedPriorityFilter, setSelectedPriorityFilter] = useState<string>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = alerts.filter(a => {
    const matchesQuery =
      a.competitorName.toLowerCase().includes(query) ||
      a.description.toLowerCase().includes(query) ||
      a.alertType.toLowerCase().includes(query);

    const matchesPriority = selectedPriorityFilter === 'all' || a.priority === selectedPriorityFilter;
    const matchesCategory = selectedCategoryFilter === 'all' || a.category === selectedCategoryFilter;

    return matchesQuery && matchesPriority && matchesCategory;
  });

  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Bell className="w-5 h-5 text-rose-400" />
            Competitor Activity Alerts ({alerts.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Prioritized notifications for critical marketing shifts requiring strategic attention.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <button
              onClick={markAllAlertsRead}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 transition"
            >
              <CheckCheck className="w-3.5 h-3.5 text-blue-400" />
              Mark All as Read ({unreadCount})
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        {/* Priority Pills */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider mr-1">Priority:</span>
          {['all', 'High', 'Medium', 'Low'].map(prio => (
            <button
              key={prio}
              onClick={() => setSelectedPriorityFilter(prio)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                selectedPriorityFilter === prio
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {prio === 'all' ? 'All Priorities' : prio}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedCategoryFilter}
            onChange={e => setSelectedCategoryFilter(e.target.value)}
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
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {filtered.map(alert => (
          <div
            key={alert.id}
            className={`glass-panel rounded-2xl p-5 border transition flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              !alert.read
                ? 'border-blue-500/40 bg-blue-950/10'
                : 'border-slate-800/80 opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <PriorityBadge priority={alert.priority} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => selectCompetitor(alert.competitorId)}
                    className="font-bold text-slate-100 hover:text-blue-400 text-sm transition"
                  >
                    {alert.competitorName}
                  </button>
                  <span className="text-xs text-slate-400 font-semibold px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-full">
                    {alert.alertType}
                  </span>
                  {!alert.read && (
                    <span className="text-[10px] bg-rose-500 text-white font-bold px-1.5 py-0.5 rounded">
                      NEW
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed max-w-3xl">
                  {alert.description}
                </p>
                <p className="text-[10px] text-slate-500 font-mono pt-1">
                  Detected: {alert.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-0 border-slate-800">
              <button
                onClick={() => onNavigate('insights')}
                className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 text-xs font-semibold rounded-xl border border-purple-500/20 transition flex items-center gap-1"
              >
                View Insight <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {!alert.read && (
                <button
                  onClick={() => markAlertRead(alert.id)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl transition flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Mark Read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
