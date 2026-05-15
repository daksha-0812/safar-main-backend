const User         = require('../models/User');
const Trip         = require('../models/Trip');
const SavedTrip    = require('../models/SavedTrip');
const Notification = require('../models/Notification');
const Media        = require('../models/Media');
const Itinerary    = require('../models/Itinerary');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc  Admin dashboard stats
// @route GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalTrips,
      totalSavedTrips,
      totalMedia,
      totalItineraries,
      totalNotifications,
      recentUsers,
      recentTrips,
    ] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Trip.countDocuments(),
      SavedTrip.countDocuments(),
      Media.countDocuments(),
      Itinerary.countDocuments(),
      Notification.countDocuments(),
      User.find({ role: 'user' }).sort({ createdAt: -1 }).limit(5).select('name email createdAt'),
      Trip.find().sort({ createdAt: -1 }).limit(5).select('title destination price duration'),
    ]);

    return sendSuccess(res, 200, 'Dashboard stats fetched.', {
      stats: {
        totalUsers,
        totalTrips,
        totalSavedTrips,
        totalMedia,
        totalItineraries,
        totalNotifications,
      },
      recentActivity: {
        recentUsers,
        recentTrips,
      },
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get all users
// @route GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;

    const filter = { role: 'user' };
    if (search) {
      filter.$or = [
        { name:  { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    return sendSuccess(res, 200, 'Users fetched.', {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      users,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Toggle user account
// @route PUT /api/admin/users/:id/disable
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, 'User not found.');
    if (user.role === 'admin') return sendError(res, 403, 'Cannot disable an admin.');

    user.isDisabled = !user.isDisabled;
    await user.save();

    const status = user.isDisabled ? 'disabled' : 'enabled';
    return sendSuccess(res, 200, `User ${status}.`, { userId: user._id, isDisabled: user.isDisabled });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Delete a user
// @route DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return sendError(res, 404, 'User not found.');
    if (user.role === 'admin') return sendError(res, 403, 'Cannot delete an admin.');

    await user.deleteOne();
    return sendSuccess(res, 200, 'User deleted.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { getDashboardStats, getAllUsers, toggleUserStatus, deleteUser };