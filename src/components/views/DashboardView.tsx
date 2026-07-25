import React from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { StatCard } from '../common/StatCard';
import { PriorityBadge } from '../common/PriorityBadge';
import {
  Users,
  Globe,
  Search,
  Share2,
  DollarSign,
  Megaphone,
  Sparkles,
  Bell,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  ExternalLink
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (tab: string) => void;
  searchQuery: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, searchQuery }) => {
  const {
    competitors,
    websiteChanges,
    keywords,
    socialActivities,
    pricingChanges,
    adCampaigns,
    insights,
    alerts,
    selectCompetitor
  } = useCompetitors();

  // Filter based on global search if typed
  const query = searchQuery.toLowerCase();

  const filteredWebsite = websiteChanges.filter(
    w => w.competitorName.toLowerCase().includes(query) || w.currentContent.toLowerCase().includes(query)
  );

  const filteredKeywords = keywords.filter(
    k => k.competitorName.toLowerCase().includes(query) || k.keyword.toLowerCase().includes(query)
  );

  const filteredSocial = socialActivities.filter(
    s => s.competitorName.toLowerCase().includes(query) || s.popularTopics.some(t => t.toLowerCase().includes(query))
  );

  const filteredPricing = pricingChanges.filter(
    p => p.competitorName.toLowerCase().includes(query) || p.planName.toLowerCase().includes(query)
  );

  const filteredAds = adCampaigns.filter(
    a => a.competitorName.toLowerCase().includes(query) || a.campaignTheme.toLowerCase().includes(query)
  );

  const filteredAlerts = alerts.filter(
    a => a.competitorName.toLowerCase().includes(query) || a.description.toLowerCase().includes(query)
  );

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="glass-panel rounded-2xl p-6 border border-blue-500/20 bg-gradient-to-r from-blue-950/40 via-slate-900/80 to-purple-950/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-[11px] font-bold uppercase tracking-wider rounded-full border border-blue-500/30">
            Hackathon Executive Overview
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-2 tracking-tight">
            Competitor Marketing Intelligence Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Real-time multi-channel surveillance across competitor websites, keyword rankings, social activity, pricing models, and advertising trends.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('insights')}
            className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-600/20 flex items-center gap-2 transition"
          >
            <Sparkles className="w-4 h-4" />
            View AI Insights ({insights.length})
          </button>
        </div>
      </div>

      {/* Core Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Competitors Tracked"
          value={competitors.length}
          subtitle="Manually added profiles"
          icon={<Users className="w-5 h-5" />}
          color="blue"
          onClick={() => onNavigate('competitors')}
        />
        <StatCard
          title="Website Changes"
          value={websiteChanges.length}
          subtitle="Content & feature diffs"
          icon={<Globe className="w-5 h-5" />}
          color="purple"
          onClick={() => onNavigate('websites')}
        />
        <StatCard
          title="Keyword Positions"
          value={keywords.length}
          subtitle="Monitored SERP terms"
          icon={<Search className="w-5 h-5" />}
          color="emerald"
          onClick={() => onNavigate('keywords')}
        />
        <StatCard
          title="Priority Alerts"
          value={alerts.filter(a => a.priority === 'High').length}
          subtitle="Require urgent review"
          icon={<Bell className="w-5 h-5" />}
          color="rose"
          onClick={() => onNavigate('alerts')}
        />
      </div>

      {/* Main 2-Column Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3 width): 5 Core Areas Snapshot */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Competitors List Preview */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                Tracked Competitors Overview
              </h3>
              <button
                onClick={() => onNavigate('competitors')}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                View All ({competitors.length}) <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {competitors.slice(0, 3).map(comp => (
                <div
                  key={comp.id}
                  onClick={() => selectCompetitor(comp.id)}
                  className="bg-slate-900/90 border border-slate-800 hover:border-blue-500/40 rounded-xl p-3.5 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-100">{comp.name}</span>
                    {comp.isDemo && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded">Sample Data</span>
                    )}
                  </div>
                  <a
                    href={comp.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 mt-1 truncate"
                  >
                    {comp.websiteUrl.replace('https://', '')} <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                  <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] space-y-1 text-slate-400">
                    <div className="flex justify-between">
                      <span>Pricing:</span>
                      <span className="text-amber-400 font-semibold">{comp.summaryMetrics.pricingStatus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Keywords:</span>
                      <span className="text-emerald-400 font-semibold">{comp.summaryMetrics.keywordTrend}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Monitoring Section Cards (Website & Keywords) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Website Changes */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Globe className="w-4 h-4 text-purple-400" />
                    Recent Website Changes
                  </h4>
                  <button onClick={() => onNavigate('websites')} className="text-xs text-blue-400 hover:underline">
                    View
                  </button>
                </div>
                <div className="space-y-3">
                  {filteredWebsite.slice(0, 2).map(item => (
                    <div key={item.id} className="bg-slate-900/80 rounded-xl p-3 border border-slate-800 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-slate-200">{item.competitorName}</span>
                        <span className="text-[10px] text-slate-400">{item.dateDetected}</span>
                      </div>
                      <p className="text-slate-300 font-medium">{item.changeType}</p>
                      <p className="text-slate-400 text-[11px] line-clamp-2 mt-1">{item.currentContent}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Keyword Movements */}
            <div className="glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                    <Search className="w-4 h-4 text-emerald-400" />
                    Keyword Movements
                  </h4>
                  <button onClick={() => onNavigate('keywords')} className="text-xs text-blue-400 hover:underline">
                    View
                  </button>
                </div>
                <div className="space-y-2">
                  {filteredKeywords.slice(0, 3).map(kw => (
                    <div key={kw.id} className="bg-slate-900/80 rounded-xl p-2.5 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-slate-200 block">{kw.keyword}</span>
                        <span className="text-[10px] text-slate-400">{kw.competitorName}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 justify-end">
                          <span className="text-slate-400 line-through text-[10px]">#{kw.previousPosition}</span>
                          <span className="font-bold text-slate-100 text-xs">#{kw.currentPosition}</span>
                        </div>
                        <span className={`text-[10px] font-bold ${kw.change > 0 ? 'text-emerald-400' : kw.change < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                          {kw.change > 0 ? `↑ +${kw.change}` : kw.change < 0 ? `↓ ${kw.change}` : '— Stable'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Social, Pricing & Ads Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Social Media */}
            <div className="glass-panel rounded-2xl p-4 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5 text-blue-400" /> Social Activity
                </span>
                <button onClick={() => onNavigate('social')} className="text-[10px] text-blue-400 hover:underline">All</button>
              </div>
              {filteredSocial.slice(0, 1).map(s => (
                <div key={s.id} className="text-xs space-y-1">
                  <p className="font-semibold text-slate-200">{s.competitorName} ({s.platform})</p>
                  <p className="text-slate-400 text-[11px]">Posting freq increased by <span className="text-emerald-400 font-bold">+{s.frequencyChangePct}%</span></p>
                  <p className="text-slate-400 text-[11px] truncate">Theme: {s.campaignThemes[0]}</p>
                </div>
              ))}
            </div>

            {/* Pricing Changes */}
            <div className="glass-panel rounded-2xl p-4 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" /> Pricing Changes
                </span>
                <button onClick={() => onNavigate('pricing')} className="text-[10px] text-blue-400 hover:underline">All</button>
              </div>
              {filteredPricing.slice(0, 1).map(p => (
                <div key={p.id} className="text-xs space-y-1">
                  <p className="font-semibold text-slate-200">{p.competitorName}</p>
                  <p className="text-rose-400 font-bold text-[11px]">{p.planName}: {p.previousPrice} → {p.currentPrice}</p>
                  <p className="text-slate-400 text-[10px]">{p.changeType} ({p.percentChange}%)</p>
                </div>
              ))}
            </div>

            {/* Advertising Trends */}
            <div className="glass-panel rounded-2xl p-4 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Megaphone className="w-3.5 h-3.5 text-purple-400" /> Ad Trends
                </span>
                <button onClick={() => onNavigate('advertising')} className="text-[10px] text-blue-400 hover:underline">All</button>
              </div>
              {filteredAds.slice(0, 1).map(a => (
                <div key={a.id} className="text-xs space-y-1">
                  <p className="font-semibold text-slate-200">{a.competitorName}</p>
                  <p className="text-purple-300 font-medium text-[11px] truncate">"{a.campaignTheme}"</p>
                  <p className="text-slate-400 text-[10px]">CTA: {a.callToAction}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1/3 width): Priority Alerts & Latest AI Insights */}
        <div className="space-y-6">
          
          {/* Priority Alerts Card */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                Recent Priority Alerts
              </h3>
              <button
                onClick={() => onNavigate('alerts')}
                className="text-xs text-blue-400 hover:underline font-semibold"
              >
                View All ({alerts.length})
              </button>
            </div>

            <div className="space-y-3">
              {filteredAlerts.slice(0, 4).map(alert => (
                <div
                  key={alert.id}
                  onClick={() => onNavigate('alerts')}
                  className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 hover:border-slate-700 cursor-pointer transition text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{alert.competitorName}</span>
                    <PriorityBadge priority={alert.priority} size="sm" />
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{alert.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>{alert.alertType}</span>
                    <span>{alert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights Quick Summary */}
          <div className="glass-panel rounded-2xl p-5 border border-purple-500/20 bg-purple-950/10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Latest Actionable Insight
              </h3>
              <button onClick={() => onNavigate('insights')} className="text-xs text-purple-400 hover:underline font-semibold">
                Explore
              </button>
            </div>

            {insights.slice(0, 1).map(ins => (
              <div key={ins.id} className="space-y-2 text-xs">
                <p className="font-bold text-slate-100">{ins.title}</p>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-2 text-[11px]">
                  <div>
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase">What Happened?</span>
                    <span className="text-slate-300">{ins.whatHappened}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase">Why It Matters?</span>
                    <span className="text-amber-300">{ins.whyItMatters}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block text-[10px] uppercase">Recommended Action</span>
                    <span className="text-emerald-400 font-semibold">{ins.recommendedAction}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
