const aiService = require('../services/aiService');
const Itinerary = require('../models/Itinerary');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// ── Generate Itinerary ────────────────────────────────────────────────────────
const generateTrip = async (req, res) => {
  try {
    const { destination, budget, days, interests, travelStyle, isSpiritual } = req.body;

    if (!destination || !days)
      return sendError(res, 400, 'destination and days are required.');

    const parsed = await aiService.generateItinerary({
      destination,
      budget:      budget      || 'moderate',
      days:        Number(days),
      interests:   Array.isArray(interests) ? interests : (interests ? [interests] : []),
      travelStyle: travelStyle || 'comfort',
      isSpiritual: isSpiritual === true || isSpiritual === 'true',
    });

    const itinerary = await Itinerary.create({
      userId:      req.user._id,
      destination: parsed.destination || destination,
      budget,
      travelStyle,
      interests:   Array.isArray(interests) ? interests : [],
      days:        parsed.days,
      summary:     parsed.summary,
      tips:        parsed.tips,
    });

    return sendSuccess(res, 200, 'Itinerary generated.', {
      itineraryId: itinerary._id,
      ...parsed,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── Food Recommendations ──────────────────────────────────────────────────────
const getFoodRecommendations = async (req, res) => {
  try {
    const { destination, preferences, budget } = req.body;
    if (!destination) return sendError(res, 400, 'destination is required.');
    const data = await aiService.getFoodRecommendations({ destination, preferences, budget });
    return sendSuccess(res, 200, 'Food recommendations fetched.', data);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── Stay Recommendations ──────────────────────────────────────────────────────
const getStayRecommendations = async (req, res) => {
  try {
    const { destination, budget, duration, travelStyle } = req.body;
    if (!destination) return sendError(res, 400, 'destination is required.');
    const data = await aiService.getStayRecommendations({ destination, budget, duration, travelStyle });
    return sendSuccess(res, 200, 'Stay recommendations fetched.', data);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── Hidden Gems ───────────────────────────────────────────────────────────────
const getHiddenGems = async (req, res) => {
  try {
    const { destination, interests } = req.body;
    if (!destination) return sendError(res, 400, 'destination is required.');
    const data = await aiService.getHiddenGems({ destination, interests });
    return sendSuccess(res, 200, 'Hidden gems fetched.', data);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── Packing List ──────────────────────────────────────────────────────────────
const getPackingList = async (req, res) => {
  try {
    const { destination, days, activities, climate } = req.body;
    if (!destination || !days) return sendError(res, 400, 'destination and days are required.');
    const data = await aiService.generatePackingList({ destination, days, activities, climate });
    return sendSuccess(res, 200, 'Packing list generated.', data);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── Travel Story ──────────────────────────────────────────────────────────────
// ✅ FIXED: Now accepts all fields that StoryPage.tsx sends
//   Frontend sends: { destination, duration, travelStyle, interests, itinerary, ... }
//   Old code only read: { destination, days, highlights, mood, travelStyle }
const generateStory = async (req, res) => {
  try {
    const {
      destination,
      duration,       // ✅ frontend sends "duration" not "days"
      days,           // fallback
      travelStyle,
      interests,      // ✅ frontend sends this as highlights
      itinerary,      // ✅ extra context for richer story
      mood,
    } = req.body;

    if (!destination) return sendError(res, 400, 'destination is required.');

    const data = await aiService.generateTravelStory({
      destination,
      days:        duration || days || 5,
      travelStyle: travelStyle || 'moderate',
      highlights:  Array.isArray(interests) ? interests : (interests ? [interests] : []),
      mood:        mood || 'adventurous',
      itinerary:   itinerary || '',
    });

    return sendSuccess(res, 200, 'Travel story generated.', data);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  generateTrip,
  getFoodRecommendations,
  getStayRecommendations,
  getHiddenGems,
  getPackingList,
  generateStory,
};