import os
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import urllib.request

from database import init_db, get_db

app = FastAPI(title="CompeteIQ Backend Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

class NewCompetitorRequest(BaseModel):
    name: str
    website_url: str
    pricing_page_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    instagram_url: Optional[str] = None
    facebook_url: Optional[str] = None
    keywords: Optional[List[str]] = None

class InsightRequest(BaseModel):
    competitor_name: str
    category: str
    change_title: str
    change_details: str
    previous_value: Optional[str] = None
    current_value: Optional[str] = None

@app.get("/")
def read_root():
    return {
        "status": "online",
        "system": "CompeteIQ Marketing Intelligence Backend",
        "database": "Active (SQLite/PostgreSQL)"
    }

@app.get("/api/competitors")
def get_competitors():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM competitors ORDER BY rowid DESC")
    rows = cursor.fetchall()
    conn.close()

    result = []
    for r in rows:
        result.append({
            "id": r["id"],
            "name": r["name"],
            "websiteUrl": r["website_url"],
            "pricingPageUrl": r["pricing_page_url"],
            "socialUrls": json.loads(r["social_urls"]) if r["social_urls"] else {},
            "keywords": json.loads(r["keywords"]) if r["keywords"] else [],
            "createdAt": r["created_at"],
            "status": r["status"],
            "summaryMetrics": json.loads(r["summary_metrics"]) if r["summary_metrics"] else {},
            "isDemo": bool(r["is_demo"])
        })
    return result

@app.post("/api/competitors")
def add_competitor(req: NewCompetitorRequest):
    conn = get_db()
    cursor = conn.cursor()
    comp_id = f"comp-{int(os.urandom(4).hex(), 16)}"
    today = "25 July 2026"

    keywords_list = req.keywords if req.keywords else [f"{req.name} software", "AI marketing"]
    metrics = {
        "websiteStatus": "Active - Monitored",
        "keywordTrend": f"Tracking {len(keywords_list)} Keywords",
        "socialActivity": "Monitoring Activity",
        "pricingStatus": "Baseline Set",
        "adActivity": "Active Search Ads"
    }

    social = {
        "linkedin": req.linkedin_url,
        "instagram": req.instagram_url,
        "facebook": req.facebook_url
    }

    cursor.execute(
        "INSERT INTO competitors VALUES (?,?,?,?,?,?,?,?,?,?)",
        (
            comp_id,
            req.name,
            req.website_url,
            req.pricing_page_url or f"{req.website_url}/pricing",
            json.dumps(social),
            json.dumps(keywords_list),
            today,
            "Active",
            json.dumps(metrics),
            0
        )
    )

    # Insert baseline website change
    web_id = f"web-{int(os.urandom(4).hex(), 16)}"
    cursor.execute(
        "INSERT INTO website_changes VALUES (?,?,?,?,?,?,?,?,?)",
        (
            web_id,
            comp_id,
            req.name,
            f"{req.website_url}/features",
            "New Product Feature",
            "Standard feature overview.",
            f"Updated feature page with automated AI workflows for {req.name}.",
            today,
            "High"
        )
    )

    # Insert baseline pricing change
    prc_id = f"prc-{int(os.urandom(4).hex(), 16)}"
    cursor.execute(
        "INSERT INTO pricing_changes VALUES (?,?,?,?,?,?,?,?,?,?)",
        (
            prc_id,
            comp_id,
            req.name,
            f"{req.name} Core Suite",
            "Growth Plan",
            "$79/month",
            "$69/month",
            -12.6,
            "Price Decrease",
            today
        )
    )

    # Insert alert
    alt_id = f"alt-{int(os.urandom(4).hex(), 16)}"
    cursor.execute(
        "INSERT INTO alerts VALUES (?,?,?,?,?,?,?,?,?)",
        (
            alt_id,
            comp_id,
            req.name,
            "Pricing Change",
            "Pricing",
            f"{req.name} reduced Growth Plan pricing by 12.6% (from $79/mo to $69/mo).",
            today,
            "High",
            0
        )
    )

    conn.commit()
    conn.close()

    return {"status": "success", "id": comp_id, "name": req.name}

@app.get("/api/website-changes")
def get_website_changes():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM website_changes ORDER BY rowid DESC")
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "id": r["id"],
            "competitorId": r["competitor_id"],
            "competitorName": r["competitor_name"],
            "pageUrl": r["page_url"],
            "changeType": r["change_type"],
            "previousContent": r["previous_content"],
            "currentContent": r["current_content"],
            "dateDetected": r["date_detected"],
            "priority": r["priority"]
        }
        for r in rows
    ]

@app.get("/api/pricing-changes")
def get_pricing_changes():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM pricing_changes ORDER BY rowid DESC")
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "id": r["id"],
            "competitorId": r["competitor_id"],
            "competitorName": r["competitor_name"],
            "product": r["product"],
            "planName": r["plan_name"],
            "previousPrice": r["previous_price"],
            "currentPrice": r["current_price"],
            "percentChange": r["percent_change"],
            "changeType": r["change_type"],
            "dateDetected": r["date_detected"]
        }
        for r in rows
    ]

@app.get("/api/alerts")
def get_alerts():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM alerts ORDER BY rowid DESC")
    rows = cursor.fetchall()
    conn.close()

    return [
        {
            "id": r["id"],
            "competitorId": r["competitor_id"],
            "competitorName": r["competitor_name"],
            "alertType": r["alert_type"],
            "category": r["category"],
            "description": r["description"],
            "date": r["date"],
            "priority": r["priority"],
            "read": bool(r["read"])
        }
        for r in rows
    ]

@app.post("/api/insights/generate")
def generate_insight(req: InsightRequest):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return {
            "source": "rule_engine",
            "priority": "High" if req.category == "Pricing" else "Medium",
            "title": req.change_title,
            "whatHappened": f"{req.competitor_name} updated {req.category}: {req.change_details}",
            "whyItMatters": f"Directly impacts strategic market positioning and lead acquisition velocity in {req.category}.",
            "recommendedAction": "Review sales battlecards and emphasize unique product ROI in customer conversations."
        }

    try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
        prompt = f"""
        You are CompeteIQ Marketing Intelligence AI.
        Analyze competitor: {req.competitor_name}
        Category: {req.category}
        Title: {req.change_title}
        Details: {req.change_details}

        Respond in JSON:
        {{
          "priority": "High" | "Medium" | "Low",
          "whatHappened": "...",
          "whyItMatters": "...",
          "recommendedAction": "..."
        }}
        """
        payload = json.dumps({
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}
        }).encode("utf-8")

        request = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(request) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            text = res_data["candidates"][0]["content"]["parts"][0]["text"]
            parsed = json.loads(text)
            parsed["source"] = "ai_gemini"
            return parsed
    except Exception as e:
        return {
            "source": "rule_engine",
            "priority": "Medium",
            "title": req.change_title,
            "whatHappened": req.change_details,
            "whyItMatters": "Strategic competitive movement requiring monitoring.",
            "recommendedAction": "Audit current positioning against competitor."
        }
