-- ============================================================
-- CompeteIQ - Full Supabase PostgreSQL Schema with RLS & Auth
-- ============================================================
-- Run this SQL script in your Supabase SQL Editor to create
-- all tables, RLS policies, and seed initial demo data.
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. COMPETITORS
-- ============================================================
CREATE TABLE IF NOT EXISTS competitors (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    website_url VARCHAR(500) NOT NULL,
    pricing_page_url VARCHAR(500),
    social_urls JSONB DEFAULT '{}',
    keywords TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    status VARCHAR(50) DEFAULT 'Active',
    summary_metrics JSONB DEFAULT '{}',
    is_demo BOOLEAN DEFAULT FALSE
);

ALTER TABLE competitors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own competitors"
    ON competitors FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own competitors"
    ON competitors FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own competitors"
    ON competitors FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own competitors"
    ON competitors FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================================
-- 2. WEBSITE CHANGES
-- ============================================================
CREATE TABLE IF NOT EXISTS website_changes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    page_url VARCHAR(500) NOT NULL,
    change_type VARCHAR(100) NOT NULL,
    previous_content TEXT,
    current_content TEXT NOT NULL,
    date_detected VARCHAR(50) NOT NULL,
    priority VARCHAR(50) NOT NULL DEFAULT 'Medium'
);

ALTER TABLE website_changes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own website_changes"
    ON website_changes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own website_changes"
    ON website_changes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own website_changes"
    ON website_changes FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 3. KEYWORDS
-- ============================================================
CREATE TABLE IF NOT EXISTS keywords (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    keyword VARCHAR(255) NOT NULL,
    previous_position INT NOT NULL DEFAULT 0,
    current_position INT NOT NULL DEFAULT 0,
    position_change INT NOT NULL DEFAULT 0,
    search_volume VARCHAR(50),
    trend VARCHAR(50) NOT NULL DEFAULT 'stable',
    rank_history INT[] DEFAULT '{}'
);

ALTER TABLE keywords ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own keywords"
    ON keywords FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own keywords"
    ON keywords FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own keywords"
    ON keywords FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 4. SOCIAL ACTIVITIES
-- ============================================================
CREATE TABLE IF NOT EXISTS social_activities (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    post_count INT NOT NULL DEFAULT 0,
    frequency_change_pct FLOAT NOT NULL DEFAULT 0,
    engagement_rate_pct FLOAT NOT NULL DEFAULT 0,
    popular_topics TEXT[] DEFAULT '{}',
    hashtags TEXT[] DEFAULT '{}',
    campaign_themes TEXT[] DEFAULT '{}',
    recent_posts JSONB DEFAULT '[]'
);

ALTER TABLE social_activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own social_activities"
    ON social_activities FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own social_activities"
    ON social_activities FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own social_activities"
    ON social_activities FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 5. PRICING CHANGES
-- ============================================================
CREATE TABLE IF NOT EXISTS pricing_changes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    product VARCHAR(255) NOT NULL,
    plan_name VARCHAR(255) NOT NULL,
    previous_price VARCHAR(100) NOT NULL,
    current_price VARCHAR(100) NOT NULL,
    percent_change FLOAT NOT NULL DEFAULT 0,
    change_type VARCHAR(100) NOT NULL,
    date_detected VARCHAR(50) NOT NULL
);

ALTER TABLE pricing_changes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own pricing_changes"
    ON pricing_changes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own pricing_changes"
    ON pricing_changes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own pricing_changes"
    ON pricing_changes FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 6. AD CAMPAIGNS
-- ============================================================
CREATE TABLE IF NOT EXISTS ad_campaigns (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    campaign_theme VARCHAR(255) NOT NULL,
    main_message TEXT NOT NULL,
    call_to_action VARCHAR(255) NOT NULL,
    offer VARCHAR(255) NOT NULL DEFAULT '',
    product_promoted VARCHAR(255) NOT NULL DEFAULT '',
    date_detected VARCHAR(50) NOT NULL,
    is_trending BOOLEAN DEFAULT FALSE
);

ALTER TABLE ad_campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own ad_campaigns"
    ON ad_campaigns FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own ad_campaigns"
    ON ad_campaigns FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own ad_campaigns"
    ON ad_campaigns FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 7. INSIGHTS
-- ============================================================
CREATE TABLE IF NOT EXISTS insights (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    priority VARCHAR(50) NOT NULL DEFAULT 'Medium',
    title VARCHAR(500) NOT NULL,
    what_happened TEXT NOT NULL,
    why_it_matters TEXT NOT NULL,
    recommended_action TEXT NOT NULL,
    date_created TIMESTAMPTZ DEFAULT NOW(),
    source VARCHAR(50) DEFAULT 'rule_engine'
);

ALTER TABLE insights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own insights"
    ON insights FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own insights"
    ON insights FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own insights"
    ON insights FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 8. ALERTS
-- ============================================================
CREATE TABLE IF NOT EXISTS alerts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    competitor_id UUID REFERENCES competitors(id) ON DELETE CASCADE NOT NULL,
    competitor_name VARCHAR(255) NOT NULL,
    alert_type VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    date_created TIMESTAMPTZ DEFAULT NOW(),
    priority VARCHAR(50) NOT NULL DEFAULT 'Medium',
    is_read BOOLEAN DEFAULT FALSE
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alerts"
    ON alerts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own alerts"
    ON alerts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own alerts"
    ON alerts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own alerts"
    ON alerts FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- SEED FUNCTION: Call after a user signs up to populate demo data
-- This is done client-side in the app via the seed service.
-- ============================================================
