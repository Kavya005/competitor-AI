export type AlertPriority = 'High' | 'Medium' | 'Low';
export type MonitoringCategory = 'Website' | 'Keywords' | 'Social Media' | 'Pricing' | 'Advertising';

export interface CompetitorSummary {
  websiteStatus: string;   // e.g. "Active", "Changes Detected"
  keywordTrend: string;    // e.g. "Increasing", "Stable", "Dropping"
  socialActivity: string;  // e.g. "High", "Moderate", "Low"
  pricingStatus: string;   // e.g. "Recent Change", "Unchanged", "New Plan"
  adActivity: string;      // e.g. "Increasing", "Active", "Paused"
}

export interface Competitor {
  id: string;
  name: string;
  websiteUrl: string;
  pricingPageUrl?: string;
  socialUrls?: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  keywords: string[];
  createdAt: string;
  status: 'Active' | 'Updating' | 'Paused';
  summaryMetrics: CompetitorSummary;
  isDemo?: boolean;
}

export interface WebsiteChange {
  id: string;
  competitorId: string;
  competitorName: string;
  pageUrl: string;
  changeType: 'New Product Feature' | 'Content Change' | 'Pricing Page Edit' | 'New Page' | 'New Offer' | 'Blog Article';
  previousContent: string;
  currentContent: string;
  dateDetected: string;
  priority: AlertPriority;
}

export interface KeywordTrack {
  id: string;
  competitorId: string;
  competitorName: string;
  keyword: string;
  previousPosition: number;
  currentPosition: number;
  change: number; // positive = gain (position improved, e.g. 15 -> 8 means change = +7)
  searchVolume: string;
  trend: 'up' | 'down' | 'stable' | 'new';
  rankHistory: number[]; // last 6 months ranks
}

export interface SocialPost {
  id: string;
  text: string;
  date: string;
  likes: number;
  shares: number;
  url: string;
  campaignTheme: string;
}

export interface SocialActivity {
  id: string;
  competitorId: string;
  competitorName: string;
  platform: 'LinkedIn' | 'Instagram' | 'Facebook' | 'YouTube';
  postCount: number;
  frequencyChangePct: number; // e.g. 30 for +30%
  engagementRatePct: number; // e.g. 4.8
  popularTopics: string[];
  hashtags: string[];
  recentPosts: SocialPost[];
  campaignThemes: string[];
}

export interface PricingChange {
  id: string;
  competitorId: string;
  competitorName: string;
  product: string;
  planName: string;
  previousPrice: string;
  currentPrice: string;
  percentChange: number; // e.g. -17
  changeType: 'Price Decrease' | 'Price Increase' | 'New Plan Introduced' | 'Discount Promo';
  dateDetected: string;
}

export interface AdCampaign {
  id: string;
  competitorId: string;
  competitorName: string;
  platform: 'Google Ads' | 'Meta Ads' | 'LinkedIn Ads' | 'YouTube Ads';
  campaignTheme: string;
  mainMessage: string;
  callToAction: string;
  offer: string;
  productPromoted: string;
  dateDetected: string;
  isTrending: boolean;
}

export interface Insight {
  id: string;
  competitorId: string;
  competitorName: string;
  category: MonitoringCategory;
  priority: AlertPriority;
  title: string;
  whatHappened: string;
  whyItMatters: string;
  recommendedAction: string;
  date: string;
  source: 'ai_gemini' | 'rule_engine';
}

export interface AlertItem {
  id: string;
  competitorId: string;
  competitorName: string;
  alertType: 'Website Change' | 'Keyword Change' | 'Social Media Activity Change' | 'Pricing Change' | 'Advertising Trend';
  category: MonitoringCategory;
  description: string;
  date: string;
  priority: AlertPriority;
  read: boolean;
}
