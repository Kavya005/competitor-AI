import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { PriorityBadge } from '../common/PriorityBadge';
import {
  Globe,
  Search,
  Share2,
  DollarSign,
  Megaphone,
  ArrowLeft,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Award,
  Sparkles,
  ArrowDownRight
} from 'lucide-react';
import { MonitoringCategory } from '../../types';

interface CompetitorDetailViewProps {
  competitorId: string;
  onBack: () => void;
  searchQuery: string;
}

export const CompetitorDetailView: React.FC<CompetitorDetailViewProps> = ({
  competitorId,
  onBack,
  searchQuery
}) => {
  const {
    competitors,
    websiteChanges,
    keywords,
    socialActivities,
    pricingChanges,
    adCampaigns,
    insights
  } = useCompetitors();

  const [activeSubTab, setActiveSubTab] = useState<MonitoringCategory>('Website');

  const competitor = competitors.find(c => c.id === competitorId);

  if (!competitor) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-slate-400 text-sm">Competitor profile not found.</p>
        <button onClick={onBack} className="px-4 py-2 bg-blue-600 text-white text-xs rounded-xl font-bold">
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Filter 5 core areas for this specific competitor
  const compWebsite = websiteChanges.filter(w => w.competitorId === competitor.id);
  const compKeywords = keywords.filter(k => k.competitorId === competitor.id);
  const compSocial = socialActivities.filter(s => s.competitorId === competitor.id);
  const compPricing = pricingChanges.filter(p => p.competitorId === competitor.id);
  const compAds = adCampaigns.filter(a => a.competitorId === competitor.id);
  const compInsights = insights.filter(i => i.competitorId === competitor.id);

  return (
    <div className="space-y-6">
      {/* Top Navigation Back */}
      <button
        onClick={onBack}
        className="text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1.5 transition"
      >
        <ArrowLeft className="w-4 h-4 text-blue-400" /> Back to Overview
      </button>

      {/* Top Header Card & Summary Status (Requirement #10) */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 font-extrabold text-2xl flex items-center justify-center shadow-lg">
              {competitor.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  {competitor.name}
                </h2>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3 h-3" /> Monitored
                </span>
              </div>
              <a
                href={competitor.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-400 hover:underline flex items-center gap-1 mt-1 font-mono"
              >
                {competitor.websiteUrl} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="text-xs text-slate-400">
            <span>Tracking Since: <strong className="text-slate-200">{competitor.createdAt}</strong></span>
          </div>
        </div>

        {/* Top Status Summary Box (Requirement #10) */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-slate-800 text-xs">
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Website Status</span>
            <span className="font-bold text-blue-400">{competitor.summaryMetrics.websiteStatus}</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Keyword Activity</span>
            <span className="font-bold text-emerald-400">{competitor.summaryMetrics.keywordTrend}</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Social Activity</span>
            <span className="font-bold text-purple-400">{competitor.summaryMetrics.socialActivity}</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Pricing Change</span>
            <span className="font-bold text-amber-400">{competitor.summaryMetrics.pricingStatus}</span>
          </div>
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Advertising Activity</span>
            <span className="font-bold text-indigo-400">{competitor.summaryMetrics.adActivity}</span>
          </div>
        </div>
      </div>

      {/* 5 Core Area Sub-Navigation Tabs */}
      <div className="flex border-b border-slate-800 space-x-2 text-xs font-bold overflow-x-auto">
        {[
          { id: 'Website', label: '1. Website Monitoring', icon: Globe, count: compWebsite.length },
          { id: 'Keywords', label: '2. Keyword Monitoring', icon: Search, count: compKeywords.length },
          { id: 'Social Media', label: '3. Social Media Activity', icon: Share2, count: compSocial.length },
          { id: 'Pricing', label: '4. Pricing Changes', icon: DollarSign, count: compPricing.length },
          { id: 'Advertising', label: '5. Advertising Trends', icon: Megaphone, count: compAds.length }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as MonitoringCategory)}
              className={`flex items-center gap-2 py-3 px-4 border-b-2 transition whitespace-nowrap ${
                isActive
                  ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-xl'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="space-y-4">
        {/* 1. Website Monitoring */}
        {activeSubTab === 'Website' && (
          <div className="space-y-4">
            {compWebsite.map(item => (
              <div key={item.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 text-sm">{item.changeType}</span>
                  <PriorityBadge priority={item.priority} size="sm" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-400">
                    <span className="text-[10px] font-bold text-slate-500 block uppercase">Previous</span>
                    <p className="font-mono text-[11px] mt-1">{item.previousContent}</p>
                  </div>
                  <div className="bg-blue-950/20 p-3 rounded-xl border border-blue-500/30 text-slate-200">
                    <span className="text-[10px] font-bold text-blue-400 block uppercase">Current</span>
                    <p className="font-mono text-[11px] mt-1">{item.currentContent}</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 block">Detected: {item.dateDetected}</span>
              </div>
            ))}
          </div>
        )}

        {/* 2. Keyword Monitoring */}
        {activeSubTab === 'Keywords' && (
          <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-4">Keyword</th>
                  <th className="p-4 text-center">Previous Rank</th>
                  <th className="p-4 text-center">Current Rank</th>
                  <th className="p-4 text-center">Change</th>
                  <th className="p-4 text-center">Search Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {compKeywords.map(kw => (
                  <tr key={kw.id} className="hover:bg-slate-900/50">
                    <td className="p-4 font-bold text-slate-100">{kw.keyword}</td>
                    <td className="p-4 text-center font-mono text-slate-400">#{kw.previousPosition}</td>
                    <td className="p-4 text-center font-mono font-bold text-slate-100">#{kw.currentPosition}</td>
                    <td className="p-4 text-center font-bold text-emerald-400">↑ +{kw.change}</td>
                    <td className="p-4 text-center font-mono text-slate-300">{kw.searchVolume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 3. Social Media Activity */}
        {activeSubTab === 'Social Media' && (
          <div className="space-y-4">
            {compSocial.map(soc => (
              <div key={soc.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 text-sm">{soc.platform} Profile</span>
                  <span className="text-emerald-400 font-bold text-xs">+{soc.frequencyChangePct}% Post Volume</span>
                </div>
                <div className="text-xs space-y-2">
                  <p className="text-slate-300 font-medium">Campaign Themes: <span className="text-purple-300">{soc.campaignThemes.join(', ')}</span></p>
                  <p className="text-slate-400">Popular Topics: {soc.popularTopics.join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. Pricing Changes */}
        {activeSubTab === 'Pricing' && (
          <div className="space-y-4">
            {compPricing.map(prc => (
              <div key={prc.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 text-sm">{prc.planName} ({prc.product})</span>
                  <span className="text-rose-400 font-bold">{prc.changeType} ({prc.percentChange}%)</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300 font-mono text-sm pt-1">
                  <span className="line-through text-slate-500">{prc.previousPrice}</span>
                  <span className="font-extrabold text-emerald-400">{prc.currentPrice}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. Advertising Trends */}
        {activeSubTab === 'Advertising' && (
          <div className="space-y-4">
            {compAds.map(ad => (
              <div key={ad.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 text-sm">"{ad.campaignTheme}"</span>
                  <span className="text-purple-400 font-bold">{ad.platform}</span>
                </div>
                <p className="text-slate-300 italic">"{ad.mainMessage}"</p>
                <div className="flex items-center justify-between text-slate-400 pt-2 border-t border-slate-800 text-[11px]">
                  <span>CTA: <strong className="text-blue-400">{ad.callToAction}</strong></span>
                  <span>Offer: <strong className="text-emerald-400">{ad.offer}</strong></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actionable Insights Breakdown for this competitor */}
      {compInsights.length > 0 && (
        <div className="pt-6 border-t border-slate-800 space-y-3">
          <h3 className="text-sm font-extrabold text-purple-300 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Synthesized AI Insights for {competitor.name}
          </h3>
          <div className="space-y-3">
            {compInsights.map(ins => (
              <div key={ins.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 text-sm">{ins.title}</span>
                  <PriorityBadge priority={ins.priority} size="sm" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] pt-1">
                  <div className="bg-slate-950 p-3 rounded-xl text-slate-300">
                    <span className="text-blue-400 font-bold block">What Happened?</span>
                    <p className="mt-1">{ins.whatHappened}</p>
                  </div>
                  <div className="bg-amber-950/20 p-3 rounded-xl text-amber-200">
                    <span className="text-amber-400 font-bold block">Why It Matters?</span>
                    <p className="mt-1">{ins.whyItMatters}</p>
                  </div>
                  <div className="bg-emerald-950/20 p-3 rounded-xl text-emerald-300 font-medium">
                    <span className="text-emerald-400 font-bold block">Recommended Action</span>
                    <p className="mt-1">{ins.recommendedAction}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
