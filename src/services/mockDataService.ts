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

export const INITIAL_COMPETITORS: Competitor[] = [
  {
    id: 'comp-a',
    name: 'Competitor A',
    websiteUrl: 'https://competitora.com',
    pricingPageUrl: 'https://competitora.com/pricing',
    socialUrls: {
      linkedin: 'https://linkedin.com/company/competitora',
      instagram: 'https://instagram.com/competitora',
      facebook: 'https://facebook.com/competitora'
    },
    keywords: ['AI software', 'AI marketing', 'Marketing automation', 'Lead generation AI'],
    createdAt: '2026-07-20',
    status: 'Active',
    summaryMetrics: {
      websiteStatus: 'Active - New AI Feature',
      keywordTrend: 'Increasing (+7 Pos)',
      socialActivity: 'High (+30% Post Freq)',
      pricingStatus: 'Price Reduced (-17%)',
      adActivity: 'Active ("Free Trial" Campaign)'
    },
    isDemo: true
  },
  {
    id: 'comp-b',
    name: 'Competitor B',
    websiteUrl: 'https://competitorb.io',
    pricingPageUrl: 'https://competitorb.io/plans',
    socialUrls: {
      linkedin: 'https://linkedin.com/company/competitorb',
      youtube: 'https://youtube.com/@competitorb'
    },
    keywords: ['Marketing Automation', 'Predictive Analytics', 'Content Copilot', 'AI Advertising'],
    createdAt: '2026-07-21',
    status: 'Active',
    summaryMetrics: {
      websiteStatus: 'Active - Content Edits',
      keywordTrend: 'Gaining Visibility (+2 Pos)',
      socialActivity: 'Moderate',
      pricingStatus: 'Unchanged',
      adActivity: 'Increasing (Google & Meta)'
    },
    isDemo: true
  },
  {
    id: 'comp-c',
    name: 'Competitor C',
    websiteUrl: 'https://competitorc.com',
    pricingPageUrl: 'https://competitorc.com/pricing',
    socialUrls: {
      linkedin: 'https://linkedin.com/company/competitorc',
      facebook: 'https://facebook.com/competitorc'
    },
    keywords: ['AI Advertising', 'Customer Intelligence', 'Lead Scoring', 'Growth Hacking'],
    createdAt: '2026-07-22',
    status: 'Active',
    summaryMetrics: {
      websiteStatus: 'Active - New Landing Page',
      keywordTrend: 'Dropping (-6 Pos)',
      socialActivity: 'High (+40% Post Freq)',
      pricingStatus: 'New Enterprise Plan',
      adActivity: 'Moderate'
    },
    isDemo: true
  }
];

export const INITIAL_WEBSITE_CHANGES: WebsiteChange[] = [
  {
    id: 'web-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    pageUrl: 'https://competitora.com/features/ai-assistant',
    changeType: 'New Product Feature',
    previousContent: 'No AI assistant mentioned on core product page.',
    currentContent: 'AI Assistant feature added with automated email generation & workflow trigger capabilities.',
    dateDetected: '25 July 2026',
    priority: 'High'
  },
  {
    id: 'web-2',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    pageUrl: 'https://competitorb.io/blog/ai-marketing-2026',
    changeType: 'Blog Article',
    previousContent: 'Page did not exist.',
    currentContent: 'Published cornerstone guide: "10 Ways Generative AI Transforms B2B Lead Nurturing in 2026".',
    dateDetected: '24 July 2026',
    priority: 'Medium'
  },
  {
    id: 'web-3',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    pageUrl: 'https://competitorc.com/solutions/enterprise',
    changeType: 'New Page',
    previousContent: '404 Page Not Found.',
    currentContent: 'Dedicated Enterprise AI Hub offering SOC2 compliance, custom SLA, and dedicated Account Executive support.',
    dateDetected: '23 July 2026',
    priority: 'Medium'
  },
  {
    id: 'web-4',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    pageUrl: 'https://competitora.com/pricing',
    changeType: 'Pricing Page Edit',
    previousContent: 'Professional Plan: $59/month',
    currentContent: 'Professional Plan reduced to $49/month with 14-day free trial banner.',
    dateDetected: '25 July 2026',
    priority: 'High'
  }
];

export const INITIAL_KEYWORDS: KeywordTrack[] = [
  {
    id: 'kw-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    keyword: 'AI Marketing Platform',
    previousPosition: 15,
    currentPosition: 8,
    change: 7,
    searchVolume: '14,800/mo',
    trend: 'up',
    rankHistory: [24, 22, 19, 17, 15, 8]
  },
  {
    id: 'kw-2',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    keyword: 'Marketing Automation',
    previousPosition: 5,
    currentPosition: 3,
    change: 2,
    searchVolume: '40,500/mo',
    trend: 'up',
    rankHistory: [9, 8, 6, 5, 5, 3]
  },
  {
    id: 'kw-3',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    keyword: 'AI Advertising',
    previousPosition: 12,
    currentPosition: 18,
    change: -6,
    searchVolume: '9,200/mo',
    trend: 'down',
    rankHistory: [8, 10, 11, 12, 14, 18]
  },
  {
    id: 'kw-4',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    keyword: 'AI software',
    previousPosition: 28,
    currentPosition: 14,
    change: 14,
    searchVolume: '90,000/mo',
    trend: 'up',
    rankHistory: [45, 38, 30, 28, 20, 14]
  },
  {
    id: 'kw-5',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    keyword: 'Predictive Analytics Tool',
    previousPosition: 10,
    currentPosition: 10,
    change: 0,
    searchVolume: '6,400/mo',
    trend: 'stable',
    rankHistory: [11, 10, 10, 10, 10, 10]
  }
];

export const INITIAL_SOCIAL_ACTIVITIES: SocialActivity[] = [
  {
    id: 'soc-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    platform: 'LinkedIn',
    postCount: 18,
    frequencyChangePct: 30,
    engagementRatePct: 5.4,
    popularTopics: ['AI Automation', 'Growth Hacking', 'Email Marketing'],
    hashtags: ['#AIMarketing', '#Automation', '#Growth2026', '#MarTech'],
    campaignThemes: ['AI-powered marketing solutions', 'Product Update 2.0'],
    recentPosts: [
      {
        id: 'post-1',
        text: '🚀 Exciting news! We just released our AI Copilot for automated email campaign generation. Cut setup time by 70%. Try it today!',
        date: '25 July 2026',
        likes: 184,
        shares: 42,
        url: 'https://linkedin.com/posts/competitora-post-1',
        campaignTheme: 'AI-powered marketing solutions'
      },
      {
        id: 'post-2',
        text: 'How are top CMOs leveraging generative workflows this quarter? Check out our latest whitepaper breakdown below 👇',
        date: '23 July 2026',
        likes: 96,
        shares: 18,
        url: 'https://linkedin.com/posts/competitora-post-2',
        campaignTheme: 'Thought Leadership'
      }
    ]
  },
  {
    id: 'soc-2',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    platform: 'LinkedIn',
    postCount: 12,
    frequencyChangePct: 10,
    engagementRatePct: 4.1,
    popularTopics: ['Predictive Analytics', 'Customer Retention'],
    hashtags: ['#PredictiveAI', '#CustomerSuccess', '#B2BMartech'],
    campaignThemes: ['Data-Driven Marketing Summit'],
    recentPosts: [
      {
        id: 'post-3',
        text: 'Data doesn’t lie. Marketers using predictive churn models see 2.3x higher customer retention. Read our study!',
        date: '24 July 2026',
        likes: 120,
        shares: 31,
        url: 'https://linkedin.com/posts/competitorb-post-1',
        campaignTheme: 'Data-Driven Marketing'
      }
    ]
  },
  {
    id: 'soc-3',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    platform: 'Instagram',
    postCount: 24,
    frequencyChangePct: 40,
    engagementRatePct: 6.2,
    popularTopics: ['Ad Creatives', 'Visual Marketing', 'Behind the Scenes'],
    hashtags: ['#AdCreativeAI', '#MarketingHacks', '#DesignTech'],
    campaignThemes: ['Summer Ad Refresh Campaign'],
    recentPosts: [
      {
        id: 'post-4',
        text: '✨ 5 high-converting ad layouts every SaaS team needs in 2026. Swipe right to see the templates! ➡️',
        date: '24 July 2026',
        likes: 412,
        shares: 88,
        url: 'https://instagram.com/p/competitorc-post-1',
        campaignTheme: 'Visual Marketing'
      }
    ]
  }
];

export const INITIAL_PRICING_CHANGES: PricingChange[] = [
  {
    id: 'prc-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    product: 'Marketing Platform',
    planName: 'Professional Plan',
    previousPrice: '$59/month',
    currentPrice: '$49/month',
    percentChange: -17,
    changeType: 'Price Decrease',
    dateDetected: '25 July 2026'
  },
  {
    id: 'prc-2',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    product: 'Customer Intelligence Suite',
    planName: 'Enterprise Custom',
    previousPrice: '$299/month',
    currentPrice: '$349/month',
    percentChange: 16.7,
    changeType: 'Price Increase',
    dateDetected: '22 July 2026'
  },
  {
    id: 'prc-3',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    product: 'Analytics Copilot',
    planName: 'Starter Tier',
    previousPrice: 'New Tier',
    currentPrice: '$19/month',
    percentChange: 0,
    changeType: 'New Plan Introduced',
    dateDetected: '20 July 2026'
  }
];

export const INITIAL_AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'ad-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    platform: 'Google Ads',
    campaignTheme: 'Free AI Trial',
    mainMessage: 'Try our top-rated AI marketing platform free for 14 days. No credit card required.',
    callToAction: 'Start Free Trial',
    offer: '14-Day Free Trial',
    productPromoted: 'Marketing Automation Suite',
    dateDetected: '25 July 2026',
    isTrending: true
  },
  {
    id: 'ad-2',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    platform: 'Meta Ads',
    campaignTheme: 'Predictive ROI Calculator',
    mainMessage: 'Calculate how much ad budget you are wasting. See instant AI breakdown.',
    callToAction: 'Calculate ROI',
    offer: 'Free Audit Tool',
    productPromoted: 'Predictive Analytics Tool',
    dateDetected: '24 July 2026',
    isTrending: true
  },
  {
    id: 'ad-3',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    platform: 'LinkedIn Ads',
    campaignTheme: 'Enterprise Case Study',
    mainMessage: 'How Acme Global boosted enterprise pipeline by 310% using Competitor C.',
    callToAction: 'Download Case Study',
    offer: 'PDF Case Study',
    productPromoted: 'Enterprise Customer Intelligence',
    dateDetected: '23 July 2026',
    isTrending: false
  }
];

export const INITIAL_INSIGHTS: Insight[] = [
  {
    id: 'ins-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    category: 'Pricing',
    priority: 'High',
    title: 'Competitor A reduced Professional Plan price by 17%',
    whatHappened: 'Competitor A slashed its core Professional Plan pricing from $59/mo to $49/mo while launching a prominent 14-day free trial hero banner on their pricing page.',
    whyItMatters: 'This aggressive price drop targets mid-market price-sensitive buyers and increases direct pressure on our standard pricing tiers.',
    recommendedAction: 'Emphasize your product\'s superior AI capabilities, multi-channel support, and higher ROI value proposition in sales collateral rather than engaging in an immediate price war.',
    date: '25 July 2026',
    source: 'rule_engine'
  },
  {
    id: 'ins-2',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    category: 'Keywords',
    priority: 'Medium',
    title: 'Competitor A gained +7 rank positions for "AI Marketing Platform"',
    whatHappened: 'Competitor A’s search engine ranking for high-intent term "AI Marketing Platform" surged from position 15 up to position 8 on page one.',
    whyItMatters: 'Breaking into the top 10 search results significantly boosts organic lead generation and visibility for lucrative high-intent buyer searches.',
    recommendedAction: 'Audit Competitor A’s newly published landing page content, update our main topic cluster on AI marketing, and secure high-quality backlink placements.',
    date: '25 July 2026',
    source: 'rule_engine'
  },
  {
    id: 'ins-3',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    category: 'Social Media',
    priority: 'Medium',
    title: 'Competitor C increased social posting frequency by 40%',
    whatHappened: 'Competitor C expanded Instagram & LinkedIn publishing volume by 40% with a heavy focus on visual ad templates and carousel posts.',
    whyItMatters: 'Increased social frequency is building strong brand top-of-mind awareness and driving higher engagement among design-focused marketing teams.',
    recommendedAction: 'Launch a short-form video & carousel tip series on LinkedIn and Instagram highlighting our platform\'s workflow speed and automated visual reports.',
    date: '24 July 2026',
    source: 'rule_engine'
  },
  {
    id: 'ins-4',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    category: 'Advertising',
    priority: 'Medium',
    title: 'Competitor B scaled Google Ads campaign targeting "Free ROI Calculator"',
    whatHappened: 'Competitor B launched new Google & Meta search ad creatives promoting an interactive "Predictive ROI Calculator" free tool.',
    whyItMatters: 'Interactive lead magnets capture top-of-funnel prospect emails at low acquisition costs before buyers evaluate alternative solutions.',
    recommendedAction: 'Create an interactive ROI benchmark widget on our homepage to capture early intent before prospects leave.',
    date: '24 July 2026',
    source: 'rule_engine'
  }
];

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-1',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    alertType: 'Pricing Change',
    category: 'Pricing',
    description: 'Competitor A reduced pricing on Professional Plan by 17% (from $59/mo to $49/mo).',
    date: '25 July 2026',
    priority: 'High',
    read: false
  },
  {
    id: 'alt-2',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    alertType: 'Website Change',
    category: 'Website',
    description: 'Competitor A published new AI Assistant feature on primary product landing page.',
    date: '25 July 2026',
    priority: 'High',
    read: false
  },
  {
    id: 'alt-3',
    competitorId: 'comp-b',
    competitorName: 'Competitor B',
    alertType: 'Keyword Change',
    category: 'Keywords',
    description: 'Competitor B improved keyword rank for "Marketing Automation" to Position #3.',
    date: '24 July 2026',
    priority: 'Medium',
    read: false
  },
  {
    id: 'alt-4',
    competitorId: 'comp-c',
    competitorName: 'Competitor C',
    alertType: 'Social Media Activity Change',
    category: 'Social Media',
    description: 'Competitor C increased social media posting frequency by 40% on Instagram.',
    date: '24 July 2026',
    priority: 'Medium',
    read: true
  },
  {
    id: 'alt-5',
    competitorId: 'comp-a',
    competitorName: 'Competitor A',
    alertType: 'Advertising Trend',
    category: 'Advertising',
    description: 'Competitor A launched a new Google Ads campaign: "Free AI Trial (14 Days)".',
    date: '25 July 2026',
    priority: 'Low',
    read: true
  }
];

// Helper to generate dynamic dataset when user adds a new competitor
export function createDynamicCompetitorData(newCompData: {
  name: string;
  websiteUrl: string;
  pricingPageUrl?: string;
  socialUrls?: { linkedin?: string; instagram?: string; facebook?: string; youtube?: string };
  keywords?: string[];
}): {
  competitor: Competitor;
  websiteChanges: WebsiteChange[];
  keywords: KeywordTrack[];
  social: SocialActivity[];
  pricing: PricingChange[];
  ads: AdCampaign[];
  insights: Insight[];
  alerts: AlertItem[];
} {
  const compId = `comp-${Date.now()}`;
  const today = '25 July 2026';
  
  const keywordsList = newCompData.keywords && newCompData.keywords.length > 0 
    ? newCompData.keywords 
    : [`${newCompData.name} software`, 'AI marketing automation', 'Enterprise solution'];

  const competitor: Competitor = {
    id: compId,
    name: newCompData.name,
    websiteUrl: newCompData.websiteUrl,
    pricingPageUrl: newCompData.pricingPageUrl || `${newCompData.websiteUrl}/pricing`,
    socialUrls: newCompData.socialUrls || { linkedin: `https://linkedin.com/company/${newCompData.name.toLowerCase().replace(/\s+/g, '')}` },
    keywords: keywordsList,
    createdAt: new Date().toISOString().split('T')[0],
    status: 'Active',
    summaryMetrics: {
      websiteStatus: 'Active - Monitored',
      keywordTrend: 'Tracking 3 Keywords',
      socialActivity: 'Monitoring Activity',
      pricingStatus: 'Baseline Set',
      adActivity: 'Active Search Ads'
    },
    isDemo: false
  };

  const websiteChanges: WebsiteChange[] = [
    {
      id: `web-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      pageUrl: `${newCompData.websiteUrl}/features`,
      changeType: 'New Product Feature',
      previousContent: 'Standard feature set overview.',
      currentContent: `Updated features page introducing automated AI workflows and real-time dashboard analytics for ${newCompData.name}.`,
      dateDetected: today,
      priority: 'High'
    },
    {
      id: `web-${Date.now()}-2`,
      competitorId: compId,
      competitorName: newCompData.name,
      pageUrl: newCompData.pricingPageUrl || `${newCompData.websiteUrl}/pricing`,
      changeType: 'Pricing Page Edit',
      previousContent: 'Monthly subscription details.',
      currentContent: 'Added annual discount banner (Save 20%) and instant 7-day trial signup CTA.',
      dateDetected: today,
      priority: 'Medium'
    }
  ];

  const keywords: KeywordTrack[] = keywordsList.map((kw, idx) => {
    const prev = Math.floor(Math.random() * 15) + 5;
    const curr = Math.max(1, prev - (Math.floor(Math.random() * 6) + 1));
    const change = prev - curr;
    return {
      id: `kw-${Date.now()}-${idx}`,
      competitorId: compId,
      competitorName: newCompData.name,
      keyword: kw,
      previousPosition: prev,
      currentPosition: curr,
      change: change,
      searchVolume: `${(Math.floor(Math.random() * 30) + 5) * 1000}/mo`,
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable',
      rankHistory: [prev + 5, prev + 3, prev + 2, prev, prev, curr]
    };
  });

  const social: SocialActivity[] = [
    {
      id: `soc-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      platform: 'LinkedIn',
      postCount: 14,
      frequencyChangePct: 25,
      engagementRatePct: 4.5,
      popularTopics: ['AI Tech', 'Product Launch', 'Customer Growth'],
      hashtags: [`#${newCompData.name.replace(/\s+/g, '')}`, '#MarTech', '#AIInnovation'],
      campaignThemes: [`${newCompData.name} Platform Release`],
      recentPosts: [
        {
          id: `post-${Date.now()}-1`,
          text: `🎯 Supercharged to announce our new updates at ${newCompData.name}! See how our customer teams achieve 3x faster response times.`,
          date: today,
          likes: 142,
          shares: 28,
          url: `${newCompData.websiteUrl}`,
          campaignTheme: 'Product Release'
        }
      ]
    }
  ];

  const pricing: PricingChange[] = [
    {
      id: `prc-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      product: `${newCompData.name} Core Suite`,
      planName: 'Growth Plan',
      previousPrice: '$79/month',
      currentPrice: '$69/month',
      percentChange: -12.6,
      changeType: 'Price Decrease',
      dateDetected: today
    }
  ];

  const ads: AdCampaign[] = [
    {
      id: `ad-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      platform: 'Google Ads',
      campaignTheme: `Try ${newCompData.name} Free`,
      mainMessage: `Scale your marketing output with ${newCompData.name}. Get started with instant setup.`,
      callToAction: 'Claim Free Demo',
      offer: 'Free Instant Trial',
      productPromoted: `${newCompData.name} Platform`,
      dateDetected: today,
      isTrending: true
    }
  ];

  const insights: Insight[] = [
    {
      id: `ins-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      category: 'Pricing',
      priority: 'High',
      title: `${newCompData.name} reduced Growth Plan pricing by 12.6%`,
      whatHappened: `${newCompData.name} updated their pricing page to drop Growth Plan rates from $79/mo to $69/mo and added a 20% annual billing discount.`,
      whyItMatters: `This lower price barrier directly targets SMB and mid-market accounts evaluating competitor alternatives.`,
      recommendedAction: `Highlight your solution's premium onboarding support, unthrottled feature limits, and superior performance ROI in customer conversations.`,
      date: today,
      source: 'rule_engine'
    },
    {
      id: `ins-${Date.now()}-2`,
      competitorId: compId,
      competitorName: newCompData.name,
      category: 'Website',
      priority: 'Medium',
      title: `${newCompData.name} released new AI workflow automation feature`,
      whatHappened: `${newCompData.name} added a prominent workflow feature section on their primary product page detailing real-time automated analytics.`,
      whyItMatters: `They are positioning heavily around automation to win prospects seeking all-in-one execution platforms.`,
      recommendedAction: `Update sales battlecards with a side-by-side workflow feature matrix showing our superior execution speed and integration depth.`,
      date: today,
      source: 'rule_engine'
    }
  ];

  const alerts: AlertItem[] = [
    {
      id: `alt-${Date.now()}-1`,
      competitorId: compId,
      competitorName: newCompData.name,
      alertType: 'Pricing Change',
      category: 'Pricing',
      description: `${newCompData.name} reduced Growth Plan pricing by 12.6% (from $79/mo to $69/mo).`,
      date: today,
      priority: 'High',
      read: false
    },
    {
      id: `alt-${Date.now()}-2`,
      competitorId: compId,
      competitorName: newCompData.name,
      alertType: 'Website Change',
      category: 'Website',
      description: `${newCompData.name} updated feature page with new automated AI workflow section.`,
      date: today,
      priority: 'Medium',
      read: false
    }
  ];

  return {
    competitor,
    websiteChanges,
    keywords,
    social,
    pricing,
    ads,
    insights,
    alerts
  };
}
