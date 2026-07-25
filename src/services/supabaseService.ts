import { supabase } from './supabaseClient';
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

// ── Helper to map DB rows to frontend types ──────────────────

function mapCompetitor(r: any): Competitor {
  return {
    id: r.id,
    name: r.name,
    websiteUrl: r.website_url,
    pricingPageUrl: r.pricing_page_url,
    socialUrls: r.social_urls || {},
    keywords: r.keywords || [],
    createdAt: r.created_at ? new Date(r.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    status: r.status || 'Active',
    summaryMetrics: r.summary_metrics || {},
    isDemo: Boolean(r.is_demo)
  };
}

function mapWebsiteChange(r: any): WebsiteChange {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    pageUrl: r.page_url,
    changeType: r.change_type,
    previousContent: r.previous_content,
    currentContent: r.current_content,
    dateDetected: r.date_detected,
    priority: r.priority
  };
}

function mapKeyword(r: any): KeywordTrack {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    keyword: r.keyword,
    previousPosition: r.previous_position,
    currentPosition: r.current_position,
    change: r.position_change,
    searchVolume: r.search_volume,
    trend: r.trend,
    rankHistory: r.rank_history || []
  };
}

function mapSocial(r: any): SocialActivity {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    platform: r.platform,
    postCount: r.post_count,
    frequencyChangePct: r.frequency_change_pct,
    engagementRatePct: r.engagement_rate_pct,
    popularTopics: r.popular_topics || [],
    hashtags: r.hashtags || [],
    recentPosts: r.recent_posts || [],
    campaignThemes: r.campaign_themes || []
  };
}

function mapPricing(r: any): PricingChange {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    product: r.product,
    planName: r.plan_name,
    previousPrice: r.previous_price,
    currentPrice: r.current_price,
    percentChange: r.percent_change,
    changeType: r.change_type,
    dateDetected: r.date_detected
  };
}

function mapAd(r: any): AdCampaign {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    platform: r.platform,
    campaignTheme: r.campaign_theme,
    mainMessage: r.main_message,
    callToAction: r.call_to_action,
    offer: r.offer,
    productPromoted: r.product_promoted,
    dateDetected: r.date_detected,
    isTrending: Boolean(r.is_trending)
  };
}

function mapInsight(r: any): Insight {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    category: r.category,
    priority: r.priority,
    title: r.title,
    whatHappened: r.what_happened,
    whyItMatters: r.why_it_matters,
    recommendedAction: r.recommended_action,
    date: r.date_created ? new Date(r.date_created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    source: r.source
  };
}

function mapAlert(r: any): AlertItem {
  return {
    id: r.id,
    competitorId: r.competitor_id,
    competitorName: r.competitor_name,
    alertType: r.alert_type,
    category: r.category,
    description: r.description,
    date: r.date_created ? new Date(r.date_created).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    priority: r.priority,
    read: Boolean(r.is_read)
  };
}

// ── FETCH ALL ────────────────────────────────────────────────

export async function fetchAllData(userId: string) {
  const [
    competitorsRes,
    websiteRes,
    keywordsRes,
    socialRes,
    pricingRes,
    adsRes,
    insightsRes,
    alertsRes
  ] = await Promise.all([
    supabase.from('competitors').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
    supabase.from('website_changes').select('*').eq('user_id', userId).order('date_detected', { ascending: false }),
    supabase.from('keywords').select('*').eq('user_id', userId),
    supabase.from('social_activities').select('*').eq('user_id', userId),
    supabase.from('pricing_changes').select('*').eq('user_id', userId).order('date_detected', { ascending: false }),
    supabase.from('ad_campaigns').select('*').eq('user_id', userId).order('date_detected', { ascending: false }),
    supabase.from('insights').select('*').eq('user_id', userId).order('date_created', { ascending: false }),
    supabase.from('alerts').select('*').eq('user_id', userId).order('date_created', { ascending: false })
  ]);

  return {
    competitors: (competitorsRes.data || []).map(mapCompetitor),
    websiteChanges: (websiteRes.data || []).map(mapWebsiteChange),
    keywords: (keywordsRes.data || []).map(mapKeyword),
    socialActivities: (socialRes.data || []).map(mapSocial),
    pricingChanges: (pricingRes.data || []).map(mapPricing),
    adCampaigns: (adsRes.data || []).map(mapAd),
    insights: (insightsRes.data || []).map(mapInsight),
    alerts: (alertsRes.data || []).map(mapAlert)
  };
}

// ── INSERT COMPETITOR + all monitoring data ──────────────────

export async function insertCompetitorPackage(userId: string, input: {
  name: string;
  websiteUrl: string;
  pricingPageUrl?: string;
  socialUrls?: Record<string, string | undefined>;
  keywords?: string[];
}) {
  const today = '25 July 2026';
  const keywordsList = input.keywords && input.keywords.length > 0
    ? input.keywords
    : [`${input.name} software`, 'AI marketing automation', 'Enterprise solution'];

  // 1. Insert competitor
  const { data: compData, error: compError } = await supabase
    .from('competitors')
    .insert({
      user_id: userId,
      name: input.name,
      website_url: input.websiteUrl,
      pricing_page_url: input.pricingPageUrl || `${input.websiteUrl}/pricing`,
      social_urls: input.socialUrls || {},
      keywords: keywordsList,
      status: 'Active',
      summary_metrics: {
        websiteStatus: 'Active - Monitored',
        keywordTrend: `Tracking ${keywordsList.length} Keywords`,
        socialActivity: 'Monitoring Activity',
        pricingStatus: 'Baseline Set',
        adActivity: 'Active Search Ads'
      },
      is_demo: false
    })
    .select()
    .single();

  if (compError || !compData) {
    console.error('Error inserting competitor:', compError);
    return null;
  }

  const compId = compData.id;

  // 2. Batch insert related records in parallel
  await Promise.all([
    // Website changes
    supabase.from('website_changes').insert([
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        page_url: `${input.websiteUrl}/features`,
        change_type: 'New Product Feature',
        previous_content: 'Standard feature set overview.',
        current_content: `Updated features page introducing automated AI workflows and real-time dashboard analytics for ${input.name}.`,
        date_detected: today,
        priority: 'High'
      },
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        page_url: input.pricingPageUrl || `${input.websiteUrl}/pricing`,
        change_type: 'Pricing Page Edit',
        previous_content: 'Monthly subscription details.',
        current_content: 'Added annual discount banner (Save 20%) and instant 7-day trial signup CTA.',
        date_detected: today,
        priority: 'Medium'
      }
    ]),

    // Keywords
    supabase.from('keywords').insert(keywordsList.map(kw => {
      const prev = Math.floor(Math.random() * 15) + 5;
      const curr = Math.max(1, prev - (Math.floor(Math.random() * 6) + 1));
      return {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        keyword: kw,
        previous_position: prev,
        current_position: curr,
        position_change: prev - curr,
        search_volume: `${(Math.floor(Math.random() * 30) + 5) * 1000}/mo`,
        trend: prev - curr > 0 ? 'up' : 'stable',
        rank_history: [prev + 5, prev + 3, prev + 2, prev, prev, curr]
      };
    })),

    // Social activity
    supabase.from('social_activities').insert({
      user_id: userId,
      competitor_id: compId,
      competitor_name: input.name,
      platform: 'LinkedIn',
      post_count: 14,
      frequency_change_pct: 25,
      engagement_rate_pct: 4.5,
      popular_topics: ['AI Tech', 'Product Launch', 'Customer Growth'],
      hashtags: [`#${input.name.replace(/\s+/g, '')}`, '#MarTech', '#AIInnovation'],
      campaign_themes: [`${input.name} Platform Release`],
      recent_posts: [{
        id: `post-${Date.now()}`,
        text: `🎯 Excited to announce our latest platform updates at ${input.name}! See how our teams achieve 3x faster response times.`,
        date: today,
        likes: 142,
        shares: 28,
        url: input.websiteUrl,
        campaignTheme: 'Product Release'
      }]
    }),

    // Pricing change
    supabase.from('pricing_changes').insert({
      user_id: userId,
      competitor_id: compId,
      competitor_name: input.name,
      product: `${input.name} Core Suite`,
      plan_name: 'Growth Plan',
      previous_price: '$79/month',
      current_price: '$69/month',
      percent_change: -12.6,
      change_type: 'Price Decrease',
      date_detected: today
    }),

    // Ad campaign
    supabase.from('ad_campaigns').insert({
      user_id: userId,
      competitor_id: compId,
      competitor_name: input.name,
      platform: 'Google Ads',
      campaign_theme: `Try ${input.name} Free`,
      main_message: `Scale your marketing output with ${input.name}. Get started with instant setup.`,
      call_to_action: 'Claim Free Demo',
      offer: 'Free Instant Trial',
      product_promoted: `${input.name} Platform`,
      date_detected: today,
      is_trending: true
    }),

    // Insights
    supabase.from('insights').insert([
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        category: 'Pricing',
        priority: 'High',
        title: `${input.name} reduced Growth Plan pricing by 12.6%`,
        what_happened: `${input.name} updated their pricing page to drop Growth Plan rates from $79/mo to $69/mo and added a 20% annual billing discount.`,
        why_it_matters: `This lower price barrier directly targets SMB and mid-market accounts evaluating competitor alternatives.`,
        recommended_action: `Highlight your solution's premium onboarding support, unthrottled feature limits, and superior performance ROI in customer conversations.`,
        source: 'rule_engine'
      },
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        category: 'Website',
        priority: 'Medium',
        title: `${input.name} released new AI workflow automation feature`,
        what_happened: `${input.name} added a prominent workflow feature section on their primary product page detailing real-time automated analytics.`,
        why_it_matters: `They are positioning heavily around automation to win prospects seeking all-in-one execution platforms.`,
        recommended_action: `Update sales battlecards with a side-by-side workflow feature matrix showing our superior execution speed and integration depth.`,
        source: 'rule_engine'
      }
    ]),

    // Alerts
    supabase.from('alerts').insert([
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        alert_type: 'Pricing Change',
        category: 'Pricing',
        description: `${input.name} reduced Growth Plan pricing by 12.6% (from $79/mo to $69/mo).`,
        priority: 'High',
        is_read: false
      },
      {
        user_id: userId,
        competitor_id: compId,
        competitor_name: input.name,
        alert_type: 'Website Change',
        category: 'Website',
        description: `${input.name} updated feature page with new automated AI workflow section.`,
        priority: 'Medium',
        is_read: false
      }
    ])
  ]);

  return compId;
}

// ── MARK ALERT READ ──────────────────────────────────────────

export async function markAlertReadInDb(alertId: string) {
  await supabase.from('alerts').update({ is_read: true }).eq('id', alertId);
}

export async function markAllAlertsReadInDb(userId: string) {
  await supabase.from('alerts').update({ is_read: true }).eq('user_id', userId);
}

// ── SEED DEMO DATA (called on first login) ───────────────────

export async function seedDemoData(userId: string) {
  // Check if user already has data
  const { count } = await supabase
    .from('competitors')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);

  if (count && count > 0) return; // Already seeded

  // Seed 3 demo competitors
  const demoCompetitors = [
    { name: 'Competitor A', websiteUrl: 'https://competitora.com', pricingPageUrl: 'https://competitora.com/pricing', socialUrls: { linkedin: 'https://linkedin.com/company/competitora', instagram: 'https://instagram.com/competitora' }, keywords: ['AI software', 'AI marketing', 'Marketing automation', 'Lead generation AI'] },
    { name: 'Competitor B', websiteUrl: 'https://competitorb.io', pricingPageUrl: 'https://competitorb.io/plans', socialUrls: { linkedin: 'https://linkedin.com/company/competitorb' }, keywords: ['Marketing Automation', 'Predictive Analytics', 'Content Copilot', 'AI Advertising'] },
    { name: 'Competitor C', websiteUrl: 'https://competitorc.com', pricingPageUrl: 'https://competitorc.com/pricing', socialUrls: { linkedin: 'https://linkedin.com/company/competitorc' }, keywords: ['AI Advertising', 'Customer Intelligence', 'Lead Scoring', 'Growth Hacking'] }
  ];

  for (const comp of demoCompetitors) {
    await insertCompetitorPackage(userId, comp);
  }
}
