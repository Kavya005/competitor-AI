import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { Share2, ThumbsUp, MessageSquare, ExternalLink, Filter, TrendingUp, Tag, Award } from 'lucide-react';

interface SocialMediaViewProps {
  searchQuery: string;
}

export const SocialMediaView: React.FC<SocialMediaViewProps> = ({ searchQuery }) => {
  const { socialActivities, competitors, selectCompetitor } = useCompetitors();
  const [selectedCompFilter, setSelectedCompFilter] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filtered = socialActivities.filter(s => {
    const matchesQuery =
      s.competitorName.toLowerCase().includes(query) ||
      s.platform.toLowerCase().includes(query) ||
      s.popularTopics.some(t => t.toLowerCase().includes(query));
    const matchesComp = selectedCompFilter === 'all' || s.competitorId === selectedCompFilter;
    return matchesQuery && matchesComp;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Share2 className="w-5 h-5 text-blue-400" />
            Social Media Activity Surveillance ({filtered.length})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor public publishing velocity, engagement metrics, visual content themes, and hashtags across networks.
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

      {/* Grid of Social Profiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(item => (
          <div
            key={item.id}
            className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition"
          >
            {/* Top Info */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <button
                  onClick={() => selectCompetitor(item.competitorId)}
                  className="text-base font-bold text-slate-100 hover:text-blue-400 transition"
                >
                  {item.competitorName}
                </button>
                <span className="ml-2 text-xs font-semibold text-blue-400 px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
                  {item.platform}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase">Posting Velocity</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +{item.frequencyChangePct}% Freq
                </span>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-3 gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block">Recent Posts</span>
                <span className="font-bold text-slate-100 text-sm">{item.postCount}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Avg Engagement</span>
                <span className="font-bold text-blue-400 text-sm">{item.engagementRatePct}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Campaign Themes</span>
                <span className="font-bold text-purple-300 text-xs truncate block">{item.campaignThemes[0]}</span>
              </div>
            </div>

            {/* Popular Topics & Hashtags */}
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Popular Topics:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.popularTopics.map((topic, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-slate-900 text-slate-300 text-[11px] rounded-lg border border-slate-800">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Trending Hashtags:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {item.hashtags.map((tag, idx) => (
                    <span key={idx} className="text-blue-400 text-[11px] font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Post Feed Preview */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                Latest Monitored Post Feed:
              </span>
              {item.recentPosts.map(post => (
                <div key={post.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                  <p className="text-slate-200 leading-relaxed text-[11px]">{post.text}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-900">
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3 text-blue-400" /> {post.likes}</span>
                      <span className="flex items-center gap-1"><Share2 className="w-3 h-3 text-purple-400" /> {post.shares}</span>
                    </span>
                    <span>{post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
