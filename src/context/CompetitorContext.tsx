import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Competitor,
  WebsiteChange,
  KeywordTrack,
  SocialActivity,
  PricingChange,
  AdCampaign,
  Insight,
  AlertItem
} from '../types';
import { useAuth } from './AuthContext';
import {
  fetchAllData,
  insertCompetitorPackage,
  markAlertReadInDb,
  markAllAlertsReadInDb,
  seedDemoData
} from '../services/supabaseService';
import { generateAiInsight, GenerateInsightInput } from '../services/geminiService';
import { supabase } from '../services/supabaseClient';
import confetti from 'canvas-confetti';

interface CompetitorContextType {
  competitors: Competitor[];
  websiteChanges: WebsiteChange[];
  keywords: KeywordTrack[];
  socialActivities: SocialActivity[];
  pricingChanges: PricingChange[];
  adCampaigns: AdCampaign[];
  insights: Insight[];
  alerts: AlertItem[];
  selectedCompetitorId: string | null;
  activeTab: string;
  apiKey: string;
  loading: boolean;
  addCompetitor: (input: {
    name: string;
    websiteUrl: string;
    pricingPageUrl?: string;
    socialUrls?: { linkedin?: string; instagram?: string; facebook?: string; youtube?: string };
    keywords?: string[];
  }) => Promise<void>;
  markAlertRead: (alertId: string) => void;
  markAllAlertsRead: () => void;
  selectCompetitor: (id: string | null) => void;
  setActiveTab: (tab: string) => void;
  setApiKey: (key: string) => void;
  generateCustomInsight: (input: GenerateInsightInput) => Promise<void>;
  refreshData: () => Promise<void>;
}

const CompetitorContext = createContext<CompetitorContextType | undefined>(undefined);

export const CompetitorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();

  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [websiteChanges, setWebsiteChanges] = useState<WebsiteChange[]>([]);
  const [keywords, setKeywords] = useState<KeywordTrack[]>([]);
  const [socialActivities, setSocialActivities] = useState<SocialActivity[]>([]);
  const [pricingChanges, setPricingChanges] = useState<PricingChange[]>([]);
  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loading, setLoading] = useState(true);
  const [apiKey, setApiKeyState] = useState<string>(() => {
    return localStorage.getItem('competeiq_apikey') || '';
  });

  const setApiKey = (key: string) => {
    setApiKeyState(key);
    localStorage.setItem('competeiq_apikey', key);
  };

  // Load all data from Supabase when user logs in
  const refreshData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await fetchAllData(user.id);
      setCompetitors(data.competitors);
      setWebsiteChanges(data.websiteChanges);
      setKeywords(data.keywords);
      setSocialActivities(data.socialActivities);
      setPricingChanges(data.pricingChanges);
      setAdCampaigns(data.adCampaigns);
      setInsights(data.insights);
      setAlerts(data.alerts);
    } catch (err) {
      console.error('Error loading data from Supabase:', err);
    }
    setLoading(false);
  }, [user]);

  // On initial user load, seed demo data if first login, then fetch
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const initData = async () => {
      setLoading(true);
      await seedDemoData(user.id);
      await refreshData();
    };

    initData();
  }, [user, refreshData]);

  const addCompetitor = async (input: {
    name: string;
    websiteUrl: string;
    pricingPageUrl?: string;
    socialUrls?: { linkedin?: string; instagram?: string; facebook?: string; youtube?: string };
    keywords?: string[];
  }) => {
    if (!user) return;

    await insertCompetitorPackage(user.id, input);

    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (e) { /* noop */ }

    // Refresh from DB to get the latest state
    await refreshData();
  };

  const markAlertRead = async (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, read: true } : a));
    await markAlertReadInDb(alertId);
  };

  const markAllAlertsRead = async () => {
    if (!user) return;
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
    await markAllAlertsReadInDb(user.id);
  };

  const selectCompetitor = (id: string | null) => {
    setSelectedCompetitorId(id);
    if (id) setActiveTab('competitor-detail');
  };

  const generateCustomInsight = async (input: GenerateInsightInput) => {
    if (!user) return;

    const partial = await generateAiInsight(input, apiKey);
    const compId = competitors.find(c => c.name === input.competitorName)?.id || '';

    // Insert into Supabase
    await supabase.from('insights').insert({
      user_id: user.id,
      competitor_id: compId,
      competitor_name: input.competitorName,
      category: input.category,
      priority: partial.priority || 'Medium',
      title: partial.title || input.changeTitle,
      what_happened: partial.whatHappened || input.changeDetails,
      why_it_matters: partial.whyItMatters || 'Strategic shift detected.',
      recommended_action: partial.recommendedAction || 'Monitor customer sentiment and update marketing response.',
      source: partial.source || 'rule_engine'
    });

    await refreshData();
  };

  return (
    <CompetitorContext.Provider
      value={{
        competitors,
        websiteChanges,
        keywords,
        socialActivities,
        pricingChanges,
        adCampaigns,
        insights,
        alerts,
        selectedCompetitorId,
        activeTab,
        apiKey,
        loading,
        addCompetitor,
        markAlertRead,
        markAllAlertsRead,
        selectCompetitor,
        setActiveTab,
        setApiKey,
        generateCustomInsight,
        refreshData
      }}
    >
      {children}
    </CompetitorContext.Provider>
  );
};

export const useCompetitors = () => {
  const context = useContext(CompetitorContext);
  if (!context) throw new Error('useCompetitors must be used within a CompetitorProvider');
  return context;
};
