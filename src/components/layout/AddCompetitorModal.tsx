import React, { useState } from 'react';
import { useCompetitors } from '../../context/CompetitorContext';
import { Building2, Globe, DollarSign, Share2, Tag, Plus, X, Sparkles } from 'lucide-react';

interface AddCompetitorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddCompetitorModal: React.FC<AddCompetitorModalProps> = ({ isOpen, onClose }) => {
  const { addCompetitor } = useCompetitors();

  const [name, setName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [pricingPageUrl, setPricingPageUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [keywordsInput, setKeywordsInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !websiteUrl.trim()) return;

    setIsSubmitting(true);

    const keywordsArray = keywordsInput
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);

    addCompetitor({
      name: name.trim(),
      websiteUrl: websiteUrl.trim().startsWith('http') ? websiteUrl.trim() : `https://${websiteUrl.trim()}`,
      pricingPageUrl: pricingPageUrl.trim() ? (pricingPageUrl.trim().startsWith('http') ? pricingPageUrl.trim() : `https://${pricingPageUrl.trim()}`) : undefined,
      socialUrls: {
        linkedin: linkedinUrl.trim() || undefined,
        instagram: instagramUrl.trim() || undefined,
        facebook: facebookUrl.trim() || undefined
      },
      keywords: keywordsArray.length > 0 ? keywordsArray : undefined
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setName('');
      setWebsiteUrl('');
      setPricingPageUrl('');
      setLinkedinUrl('');
      setInstagramUrl('');
      setFacebookUrl('');
      setKeywordsInput('');
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-xl rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden relative">
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Add New Competitor</h3>
              <p className="text-xs text-slate-400">Initialize marketing monitoring across 5 core areas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Competitor Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Competitor Name <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Competitor A"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Company Website URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Company Website URL <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                required
                value={websiteUrl}
                onChange={e => setWebsiteUrl(e.target.value)}
                placeholder="https://competitora.com"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Optional Pricing Page URL */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
              Optional Pricing Page URL
            </label>
            <div className="relative">
              <DollarSign className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={pricingPageUrl}
                onChange={e => setPricingPageUrl(e.target.value)}
                placeholder="https://competitora.com/pricing"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Optional Social Media URLs */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5 flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-blue-400" />
              Optional Social Media URLs
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <input
                type="text"
                value={linkedinUrl}
                onChange={e => setLinkedinUrl(e.target.value)}
                placeholder="LinkedIn URL"
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={instagramUrl}
                onChange={e => setInstagramUrl(e.target.value)}
                placeholder="Instagram URL"
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={facebookUrl}
                onChange={e => setFacebookUrl(e.target.value)}
                placeholder="Facebook URL"
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Optional Keywords to Monitor */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-purple-400" />
              Keywords to Monitor (Comma separated)
            </label>
            <textarea
              rows={2}
              value={keywordsInput}
              onChange={e => setKeywordsInput(e.target.value)}
              placeholder="e.g. AI software, AI marketing, Marketing automation"
              className="w-full p-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Demo info hint */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 text-xs text-blue-300 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              Adding a competitor will instantly generate baseline monitoring data across Websites, Keywords, Social, Pricing, and Ads, along with dynamic AI Insights & Alerts.
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name || !websiteUrl}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2 transition"
            >
              <Plus className="w-4 h-4" />
              {isSubmitting ? 'Initializing Monitoring...' : 'Add Competitor'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
