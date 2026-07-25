import { Insight, AlertPriority, MonitoringCategory } from '../types';

export interface GenerateInsightInput {
  competitorName: string;
  category: MonitoringCategory;
  changeTitle: string;
  changeDetails: string;
  previousValue?: string;
  currentValue?: string;
}

export async function generateAiInsight(
  input: GenerateInsightInput,
  apiKey?: string
): Promise<Partial<Insight>> {
  const activeKey = apiKey || import.meta.env.VITE_GEMINI_API_KEY;

  if (!activeKey) {
    return generateFallbackInsight(input);
  }

  try {
    const prompt = `
You are CompeteIQ, an elite Competitor Marketing Intelligence AI.
Analyze the following competitor activity and provide actionable marketing intelligence.

Competitor: ${input.competitorName}
Monitoring Area: ${input.category}
Activity Title: ${input.changeTitle}
Details: ${input.changeDetails}
Previous State: ${input.previousValue || 'N/A'}
Current State: ${input.currentValue || 'N/A'}

Respond strictly with valid JSON with these 4 key fields:
{
  "priority": "High" | "Medium" | "Low",
  "whatHappened": "Clear, concise 1-2 sentence explanation of what changed.",
  "whyItMatters": "Strategic business impact assessment explaining why this change is important.",
  "recommendedAction": "Actionable response or strategic recommendation for our business."
}
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${activeKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.2
          }
        })
      }
    );

    if (!response.ok) {
      console.warn('Gemini API call returned non-200 status, using fallback insight engine');
      return generateFallbackInsight(input);
    }

    const data = await response.json();
    const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!jsonText) {
      return generateFallbackInsight(input);
    }

    const parsed = JSON.parse(jsonText);
    
    return {
      title: input.changeTitle,
      category: input.category,
      priority: (parsed.priority as AlertPriority) || 'Medium',
      whatHappened: parsed.whatHappened || input.changeDetails,
      whyItMatters: parsed.whyItMatters || 'Requires executive marketing attention to maintain market share.',
      recommendedAction: parsed.recommendedAction || 'Review campaign positioning and evaluate product counter-offers.',
      source: 'ai_gemini'
    };
  } catch (error) {
    console.error('Error generating Gemini AI Insight:', error);
    return generateFallbackInsight(input);
  }
}

export function generateFallbackInsight(input: GenerateInsightInput): Partial<Insight> {
  let priority: AlertPriority = 'Medium';
  let whatHappened = `${input.competitorName} updated activities in ${input.category}: ${input.changeDetails}`;
  let whyItMatters = '';
  let recommendedAction = '';

  switch (input.category) {
    case 'Pricing':
      priority = 'High';
      whatHappened = `${input.competitorName} adjusted pricing structure on key plans (${input.previousValue || 'Previous'} -> ${input.currentValue || 'Current'}).`;
      whyItMatters = `Pricing changes directly alter buyer decision-making and price sensitivity in competitive deal evaluation.`;
      recommendedAction = `Reinforce unique product value, roi calculators, and enterprise feature depth in sales collateral rather than dropping prices.`;
      break;

    case 'Keywords':
      priority = 'Medium';
      whatHappened = `${input.competitorName} shifted SEO ranking position for high-volume keyword: ${input.changeTitle}.`;
      whyItMatters = `Improved search visibility steals high-intent buyer traffic from primary conversion funnels.`;
      recommendedAction = `Optimize core pillar landing pages, update meta tags, and boost backlink acquisition for target terms.`;
      break;

    case 'Social Media':
      priority = 'Medium';
      whatHappened = `${input.competitorName} increased social campaign velocity and content publishing volume.`;
      whyItMatters = `Aggressive social presence drives brand share of voice and prospect engagement across digital channels.`;
      recommendedAction = `Counter with focused short-form visual content highlighting customer testimonials and workflow velocity.`;
      break;

    case 'Website':
      priority = input.changeTitle.toLowerCase().includes('pricing') ? 'High' : 'Medium';
      whatHappened = `${input.competitorName} published changes to website pages: ${input.changeDetails}.`;
      whyItMatters = `Website edits indicate strategic repositioning, feature releases, or new lead generation funnels.`;
      recommendedAction = `Update competitive battlecards and train sales representatives on overcoming new positioning claims.`;
      break;

    case 'Advertising':
      priority = 'Low';
      whatHappened = `${input.competitorName} launched active ad creatives focused on "${input.changeTitle}".`;
      whyItMatters = `Paid ad messaging reveals high-priority quarterly conversion offers and budget allocation.`;
      recommendedAction = `Test counter-messaging in search ad campaigns highlighting complimentary trial bonuses.`;
      break;
  }

  return {
    title: input.changeTitle,
    category: input.category,
    priority,
    whatHappened,
    whyItMatters,
    recommendedAction,
    source: 'rule_engine'
  };
}
