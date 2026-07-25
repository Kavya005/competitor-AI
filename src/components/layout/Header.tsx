import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { useAuth } from '../../context/AuthContext';
import { Plus, Sparkles, RefreshCw, Bell, Search, LogOut, User } from 'lucide-react';

interface HeaderProps {
  onOpenAddModal: () => void;
  onOpenApiKeyModal: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAddModal,
  onOpenApiKeyModal,
  searchQuery,
  onSearchChange
}) => {
  const { alerts, refreshData, apiKey, setActiveTab, selectCompetitor } = useCompetitors();
  const { user, signOut } = useAuth();
  const unreadAlerts = alerts.filter(a => !a.read).length;
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';

  return (
    <header className="h-16 bg-slate-900/60 border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
      {/* Search Input */}
      <div className="relative w-72">
        <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search competitors, keywords, ads..."
          className="w-full pl-9 pr-4 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 transition"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Gemini AI Config Status */}
        <button
          onClick={onOpenApiKeyModal}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
            apiKey
              ? 'bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
          }`}
          title="Configure Gemini API Key"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{apiKey ? 'AI Active' : 'AI Config'}</span>
        </button>

        {/* Refresh from Supabase */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-slate-400 hover:text-slate-200 text-xs font-medium rounded-xl transition"
          title="Refresh data from Supabase"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Alerts Counter */}
        <button
          onClick={() => { selectCompetitor(null); setActiveTab('alerts'); }}
          className="relative p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition"
        >
          <Bell className="w-4 h-4" />
          {unreadAlerts > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
              {unreadAlerts}
            </span>
          )}
        </button>

        {/* Add Competitor CTA */}
        <button
          onClick={onOpenAddModal}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-md shadow-blue-600/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Competitor</span>
        </button>

        {/* User Info & Sign Out */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-800">
          <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xs font-bold">
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs text-slate-300 font-medium hidden md:inline max-w-[100px] truncate">
            {userName}
          </span>
          <button
            onClick={signOut}
            className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition"
            title="Sign out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
