import os
import sqlite3
import json
from typing import List, Dict, Any

DB_FILE = os.path.join(os.path.dirname(__file__), "competeiq.db")

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Create tables in SQLite
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS competitors (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        website_url TEXT NOT NULL,
        pricing_page_url TEXT,
        social_urls TEXT,
        keywords TEXT,
        created_at TEXT NOT NULL,
        status TEXT DEFAULT 'Active',
        summary_metrics TEXT,
        is_demo INTEGER DEFAULT 0
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS website_changes (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        page_url TEXT NOT NULL,
        change_type TEXT NOT NULL,
        previous_content TEXT,
        current_content TEXT NOT NULL,
        date_detected TEXT NOT NULL,
        priority TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS keywords (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        keyword TEXT NOT NULL,
        previous_position INTEGER NOT NULL,
        current_position INTEGER NOT NULL,
        position_change INTEGER NOT NULL,
        search_volume TEXT,
        trend TEXT NOT NULL,
        rank_history TEXT
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS social_activities (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        platform TEXT NOT NULL,
        post_count INTEGER NOT NULL,
        frequency_change_pct REAL NOT NULL,
        engagement_rate_pct REAL NOT NULL,
        popular_topics TEXT,
        hashtags TEXT,
        campaign_themes TEXT
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS pricing_changes (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        product TEXT NOT NULL,
        plan_name TEXT NOT NULL,
        previous_price TEXT NOT NULL,
        current_price TEXT NOT NULL,
        percent_change REAL NOT NULL,
        change_type TEXT NOT NULL,
        date_detected TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS ad_campaigns (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        platform TEXT NOT NULL,
        campaign_theme TEXT NOT NULL,
        main_message TEXT NOT NULL,
        call_to_action TEXT NOT NULL,
        offer TEXT NOT NULL,
        product_promoted TEXT NOT NULL,
        date_detected TEXT NOT NULL,
        is_trending INTEGER DEFAULT 0
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS insights (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        category TEXT NOT NULL,
        priority TEXT NOT NULL,
        title TEXT NOT NULL,
        what_happened TEXT NOT NULL,
        why_it_matters TEXT NOT NULL,
        recommended_action TEXT NOT NULL,
        date TEXT NOT NULL,
        source TEXT DEFAULT 'rule_engine'
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS alerts (
        id TEXT PRIMARY KEY,
        competitor_id TEXT NOT NULL,
        competitor_name TEXT NOT NULL,
        alert_type TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        date TEXT NOT NULL,
        priority TEXT NOT NULL,
        read INTEGER DEFAULT 0
    )
    """)

    conn.commit()

    # Seed baseline if empty
    cursor.execute("SELECT COUNT(*) FROM competitors")
    if cursor.fetchone()[0] == 0:
        seed_baseline(conn)

    conn.close()

def seed_baseline(conn):
    cursor = conn.cursor()

    # Competitor A, B, C
    comps = [
        ("comp-a", "Competitor A", "https://competitora.com", "https://competitora.com/pricing", json.dumps({"linkedin": "https://linkedin.com/company/competitora"}), json.dumps(["AI software", "AI marketing", "Marketing automation"]), "2026-07-20", "Active", json.dumps({"websiteStatus": "Active - New AI Feature", "keywordTrend": "Increasing (+7 Pos)", "socialActivity": "High (+30% Post Freq)", "pricingStatus": "Price Reduced (-17%)", "adActivity": "Active (\"Free Trial\" Campaign)"}), 1),
        ("comp-b", "Competitor B", "https://competitorb.io", "https://competitorb.io/plans", json.dumps({"linkedin": "https://linkedin.com/company/competitorb"}), json.dumps(["Marketing Automation", "Predictive Analytics"]), "2026-07-21", "Active", json.dumps({"websiteStatus": "Active - Content Edits", "keywordTrend": "Gaining Visibility (+2 Pos)", "socialActivity": "Moderate", "pricingStatus": "Unchanged", "adActivity": "Increasing (Google & Meta)"}), 1),
        ("comp-c", "Competitor C", "https://competitorc.com", "https://competitorc.com/pricing", json.dumps({"linkedin": "https://linkedin.com/company/competitorc"}), json.dumps(["AI Advertising", "Customer Intelligence"]), "2026-07-22", "Active", json.dumps({"websiteStatus": "Active - New Landing Page", "keywordTrend": "Dropping (-6 Pos)", "socialActivity": "High (+40% Post Freq)", "pricingStatus": "New Enterprise Plan", "adActivity": "Moderate"}), 1)
    ]
    cursor.executemany("INSERT INTO competitors VALUES (?,?,?,?,?,?,?,?,?,?)", comps)

    # Initial Website Changes
    web = [
        ("web-1", "comp-a", "Competitor A", "https://competitora.com/features/ai-assistant", "New Product Feature", "No AI assistant mentioned on core product page.", "AI Assistant feature added to product page.", "25 July 2026", "High"),
        ("web-2", "comp-b", "Competitor B", "https://competitorb.io/blog/ai-marketing-2026", "Blog Article", "Page did not exist.", "Published cornerstone guide: 10 Ways Generative AI Transforms B2B Lead Nurturing in 2026.", "24 July 2026", "Medium")
    ]
    cursor.executemany("INSERT INTO website_changes VALUES (?,?,?,?,?,?,?,?,?)", web)

    # Initial Pricing Changes
    pricing = [
        ("prc-1", "comp-a", "Competitor A", "Marketing Platform", "Professional Plan", "$59/month", "$49/month", -17.0, "Price Decrease", "25 July 2026"),
        ("prc-2", "comp-c", "Competitor C", "Customer Intelligence Suite", "Enterprise Custom", "$299/month", "$349/month", 16.7, "Price Increase", "22 July 2026")
    ]
    cursor.executemany("INSERT INTO pricing_changes VALUES (?,?,?,?,?,?,?,?,?,?)", pricing)

    # Initial Alerts
    alerts = [
        ("alt-1", "comp-a", "Competitor A", "Pricing Change", "Pricing", "Competitor A reduced pricing on Professional Plan by 17% (from $59/mo to $49/mo).", "25 July 2026", "High", 0),
        ("alt-2", "comp-a", "Competitor A", "Website Change", "Website", "Competitor A published new AI Assistant feature on primary product landing page.", "25 July 2026", "High", 0)
    ]
    cursor.executemany("INSERT INTO alerts VALUES (?,?,?,?,?,?,?,?,?)", alerts)

    conn.commit()
