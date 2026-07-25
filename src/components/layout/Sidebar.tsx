import React from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import {
  LayoutDashboard,
  Users,
  Globe,
  Search,
  Share2,
  DollarSign,
  Megaphone,
  Sparkles,
  Bell,
  Activity,
  Plus
} from 'lucide-react';

interface SidebarProps {
  onOpenAddModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenAddModal }) => {
  const { activeTab, setActiveTab, selectedCompetitorId, selectCompetitor, competitors, alerts } = useCompetitors();

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'competitors', label: 'Competitors', icon: Users, badge: competitors.length },
    { id: 'websites', label: 'Websites', icon: Globe },
    { id: 'keywords', label: 'Keywords', icon: Search },
    { id: 'social', label: 'Social Media', icon: Share2 },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'advertising', label: 'Advertising', icon: Megaphone },
    { id: 'insights', label: 'Actionable Insights', icon: Sparkles },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: unreadAlertsCount > 0 ? unreadAlertsCount : undefined, badgeColor: 'bg-rose-500 text-white' },
  ];

  return (
    <aside className="w-64 bg-slate-900/90 border-r border-slate-800 flex flex-col h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { selectCompetitor(null); setActiveTab('dashboard'); }}>
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-xl shadow-lg shadow-blue-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-white tracking-tight leading-none flex items-center gap-1">
              Compete<span className="text-blue-400">IQ</span>
            </h1>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">Marketing Intelligence</span>
          </div>
        </div>
      </div>

      {/* Main Action Button */}
      <div className="p-4">
        <button
          onClick={onOpenAddModal}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          Add Competitor
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Core Monitoring
        </div>

        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = (activeTab === item.id) && !selectedCompetitorId;

          return (
            <button
              key={item.id}
              onClick={() => {
                selectCompetitor(null);
                setActiveTab(item.id);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 font-semibold border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800/80 text-[11px] text-slate-500 space-y-1">
        <div className="flex items-center justify-between">
          <span>Demo System</span>
          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Live Active
          </span>
        </div>
        <p className="text-slate-600 text-[10px]">CompeteIQ MVP v1.0 • Hackathon Edition</p>
      </div>
    </aside>
  );
};
