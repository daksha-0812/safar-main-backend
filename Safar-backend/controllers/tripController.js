const Trip = require('../models/Trip');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc  Create a trip (admin only)
// @route POST /api/trips
const createTrip = async (req, res) => {
  try {
    const { title, destination, price, duration, description, category, isSpiritual } = req.body;

    if (!title || !destination || price == null || !duration || !description) {
      return sendError(res, 400, 'All fields are required.');
    }

    const trip = await Trip.create({
      title,
      destination,
      price,
      duration,
      description,
      category: category || 'leisure',
      isSpiritual: isSpiritual === 'true' || isSpiritual === true,
      createdBy: req.user._id,
    });

    return sendSuccess(res, 201, 'Trip created successfully.', { trip });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get all trips
// @route GET /api/trips
const getAllTrips = async (req, res) => {
  try {
    const { destination, category, isSpiritual, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (destination) filter.destination = { $regex: destination, $options: 'i' };
    if (category)    filter.category    = category;
    if (isSpiritual) filter.isSpiritual = isSpiritual === 'true';

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Trip.countDocuments(filter);
    const trips = await Trip.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    return sendSuccess(res, 200, 'Trips fetched.', {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      trips,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get single trip
// @route GET /api/trips/:id
const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id).populate('createdBy', 'name email');
    if (!trip) return sendError(res, 404, 'Trip not found.');

    return sendSuccess(res, 200, 'Trip fetched.', { trip });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Update a trip (admin only)
// @route PUT /api/trips/:id
const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return sendError(res, 404, 'Trip not found.');

    const fields = ['title', 'destination', 'price', 'duration', 'description', 'category', 'isSpiritual'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) trip[field] = req.body[field];
    });

    await trip.save();
    return sendSuccess(res, 200, 'Trip updated.', { trip });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Delete a trip (admin only)
// @route DELETE /api/trips/:id
const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);
    if (!trip) return sendError(res, 404, 'Trip not found.');

    return sendSuccess(res, 200, 'Trip deleted.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { createTrip, getAllTrips, getTripById, updateTrip, deleteTrip };