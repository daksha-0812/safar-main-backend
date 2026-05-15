const SavedTrip = require('../models/SavedTrip');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc  Save a trip
// @route POST /api/save-trip
const saveTrip = async (req, res) => {
  try {
    const { tripId, itinerary, notes } = req.body;

    if (!tripId && !itinerary) {
      return sendError(res, 400, 'Provide either a tripId or itinerary ID.');
    }

    if (tripId) {
      const existing = await SavedTrip.findOne({ userId: req.user._id, tripId });
      if (existing) return sendError(res, 400, 'You have already saved this trip.');
    }

    const saved = await SavedTrip.create({
      userId:    req.user._id,
      tripId:    tripId    || null,
      itinerary: itinerary || null,
      notes:     notes     || '',
    });

    return sendSuccess(res, 201, 'Trip saved successfully.', { saved });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get all saved trips
// @route GET /api/save-trip
const getSavedTrips = async (req, res) => {
  try {
    const savedTrips = await SavedTrip.find({ userId: req.user._id })
      .populate('tripId', 'title destination price duration images category')
      .populate('itinerary', 'destination days summary')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 200, 'Saved trips fetched.', { savedTrips });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Remove a saved trip
// @route DELETE /api/save-trip/:id
const removeSavedTrip = async (req, res) => {
  try {
    const saved = await SavedTrip.findOne({ _id: req.params.id, userId: req.user._id });
    if (!saved) return sendError(res, 404, 'Saved trip not found.');

    await saved.deleteOne();
    return sendSuccess(res, 200, 'Removed from saved trips.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { saveTrip, getSavedTrips, removeSavedTrip };