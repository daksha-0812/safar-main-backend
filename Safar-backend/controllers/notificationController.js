const Notification = require('../models/Notification');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc  Create notification (admin)
// @route POST /api/notifications
const createNotification = async (req, res) => {
  try {
    const { userId, message, tripId } = req.body;
    if (!message) return sendError(res, 400, 'message is required.');

    const notification = await Notification.create({
      userId:  userId || null,
      message,
      tripId:  tripId || null,
    });

    return sendSuccess(res, 201, 'Notification sent.', { notification });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get notifications for current user
// @route GET /api/notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [
        { userId: req.user._id },
        { userId: null },
      ],
    })
      .sort({ createdAt: -1 })
      .populate('tripId', 'title destination');

    return sendSuccess(res, 200, 'Notifications fetched.', { notifications });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Mark notification as read
// @route PUT /api/notifications/read/:id
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) return sendError(res, 404, 'Notification not found.');

    notification.isRead = true;
    await notification.save();

    return sendSuccess(res, 200, 'Marked as read.', { notification });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Mark all notifications as read
// @route PUT /api/notifications/read-all
const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { $or: [{ userId: req.user._id }, { userId: null }], isRead: false },
      { $set: { isRead: true } }
    );

    return sendSuccess(res, 200, 'All notifications marked as read.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { createNotification, getNotifications, markAsRead, markAllAsRead };