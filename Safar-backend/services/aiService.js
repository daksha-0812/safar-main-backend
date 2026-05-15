const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ── Call Groq ────────────────────────────────────────────────────────────────
const callGroq = async (prompt) => {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.9, // 🔥 more variation
    max_tokens: 4096,
  });

  const text = response.choices?.[0]?.message?.content;
  if (!text) throw new Error('No response from Groq AI.');
  return text;
};

// ── Safe JSON Parse ──────────────────────────────────────────────────────────
const parseJSON = (text) => {
  try {
    const cleaned = text.replace(/```json|```/gi, '').trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("JSON Parse Error:", text);
    throw new Error("Invalid JSON from AI");
  }
};

// ── Generate Itinerary (FIXED) ───────────────────────────────────────────────
const generateItinerary = async ({
  destination,
  budget,
  days,
  interests,
  travelStyle,
  isSpiritual,
}) => {
  const spiritualExtra = isSpiritual
    ? `
    IMPORTANT - This is a SPIRITUAL journey:
    - Include temples, mosques, sacred places
    - Add rituals and timings
    - Mention dress codes
    - Include meditation/yoga
  `
    : '';

  const prompt = `
You are an expert AI travel planner.

IMPORTANT:
- Generate a UNIQUE itinerary every time
- DO NOT repeat common plans
- Use REAL places from ${destination}
- Vary activities, timing, and structure

TRIP DETAILS:
Destination: ${destination}
Days: ${days}
Budget: ${budget}
Travel Style: ${travelStyle}
Interests: ${interests.join(', ')}

${spiritualExtra}

Respond ONLY JSON:

{
  "destination": "${destination}",
  "summary": "string",
  "tips": ["tip1", "tip2"],
  "days": [
    {
      "day": 1,
      "title": "string",
      "activities": [
        {
          "time": "string",
          "activity": "string",
          "location": "string",
          "description": "string",
          "tips": "string"
        }
      ]
    }
  ]
}
`;

  try {
    const text = await callGroq(prompt);
    const parsed = parseJSON(text);

    if (!parsed.days || parsed.days.length === 0) {
      throw new Error("Invalid itinerary structure");
    }

    return parsed;
  } catch (err) {
    console.warn("Retrying AI itinerary generation...");

    const retryText = await callGroq(prompt);
    return parseJSON(retryText);
  }
};

// ── Food Recommendations ─────────────────────────────────────────────────────
const getFoodRecommendations = async ({ destination, preferences, budget }) => {
  const prompt = `
Recommend food experiences in ${destination}.
Preferences: ${preferences || 'local cuisine'}
Budget: ${budget || 'moderate'}

Respond JSON:
{
  "destination": "string",
  "restaurants": [
    {
      "name": "string",
      "cuisine": "string",
      "priceRange": "$ | $$ | $$$",
      "mustTry": ["dish"],
      "address": "string",
      "tip": "string"
    }
  ],
  "streetFood": [
    {
      "name": "string",
      "where": "string",
      "price": "string",
      "tip": "string"
    }
  ],
  "localSpecialties": ["string"],
  "foodTips": ["string"]
}
`;

  return parseJSON(await callGroq(prompt));
};

// ── Stay Recommendations ─────────────────────────────────────────────────────
const getStayRecommendations = async ({
  destination,
  budget,
  duration,
  travelStyle,
}) => {
  const prompt = `
Recommend stays in ${destination}.
Budget: ${budget}
Duration: ${duration}
Style: ${travelStyle}

Respond JSON:
{
  "destination": "string",
  "hotels": [
    {
      "name": "string",
      "type": "Luxury | Mid-range | Budget",
      "pricePerNight": "string",
      "rating": "string",
      "highlights": ["string"],
      "location": "string",
      "bookingTip": "string"
    }
  ],
  "stayTips": ["string"],
  "bestAreas": ["string"]
}
`;

  return parseJSON(await callGroq(prompt));
};

// ── Hidden Gems ──────────────────────────────────────────────────────────────
const getHiddenGems = async ({ destination, interests }) => {
  const prompt = `
Give hidden gems in ${destination}.
Interests: ${interests?.join(', ') || 'all'}

Respond JSON:
{
  "destination": "string",
  "gems": [
    {
      "name": "string",
      "type": "Nature | Food | Culture",
      "description": "string",
      "location": "string",
      "bestTime": "string",
      "insiderTip": "string",
      "howToGet": "string"
    }
  ],
  "localSecrets": ["string"]
}
`;

  return parseJSON(await callGroq(prompt));
};

// ── Packing List ─────────────────────────────────────────────────────────────
const generatePackingList = async ({
  destination,
  days,
  activities,
  climate,
}) => {
  const prompt = `
Create packing list for ${destination}.
Days: ${days}
Activities: ${activities?.join(', ') || 'general'}
Climate: ${climate || 'moderate'}

Respond JSON:
{
  "destination": "string",
  "categories": {
    "clothing": ["item"],
    "toiletries": ["item"],
    "electronics": ["item"],
    "documents": ["item"],
    "medications": ["item"],
    "accessories": ["item"],
    "footwear": ["item"],
    "miscellaneous": ["item"]
  },
  "tips": ["string"],
  "doNotForget": ["string"]
}
`;

  return parseJSON(await callGroq(prompt));
};

// ── Travel Story (FIXED) ─────────────────────────────────────────────────────
const generateTravelStory = async ({
  destination,
  days,
  highlights,
  mood,
  travelStyle,
  itinerary,
}) => {
  const itineraryContext = itinerary
    ? `\nItinerary:\n${JSON.stringify(itinerary)}`
    : '';

  const prompt = `
Write a travel story about ${destination}.
Days: ${days}
Highlights: ${highlights?.join(', ') || 'travel'}
Mood: ${mood || 'adventurous'}
Style: ${travelStyle || 'moderate'}
${itineraryContext}

Respond JSON:
{
  "title": "string",
  "subtitle": "string",
  "story": "string",
  "tags": ["string"],
  "readTime": "string"
}
`;

  return parseJSON(await callGroq(prompt));
};

module.exports = {
  generateItinerary,
  getFoodRecommendations,
  getStayRecommendations,
  getHiddenGems,
  generatePackingList,
  generateTravelStory,
};