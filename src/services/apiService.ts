// CompeteIQ API Integration Service for Backend & DB Sync

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

export async function fetchBackendCompetitors() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/competitors`);
    if (res.ok) return await res.json();
  } catch (e) {
    // Silently fall back to LocalStorage
  }
  return null;
}

export async function postBackendCompetitor(payload: {
  name: string;
  website_url: string;
  pricing_page_url?: string;
  linkedin_url?: string;
  instagram_url?: string;
  facebook_url?: string;
  keywords?: string[];
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/competitors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) return await res.json();
  } catch (e) {
    // Silently fall back
  }
  return null;
}

export async function generateBackendInsight(payload: {
  competitor_name: string;
  category: string;
  change_title: string;
  change_details: string;
  previous_value?: string;
  current_value?: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/insights/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) return await res.json();
  } catch (e) {
    // Fall back to client Gemini or rule engine
  }
  return null;
}
