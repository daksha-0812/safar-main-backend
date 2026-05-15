const Media    = require('../models/Media');
const cloudinary = require('../config/cloudinary');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @desc  Upload media
// @route POST /api/media/upload
const uploadMedia = async (req, res) => {
  try {
    const { tripId, caption } = req.body;

    if (!tripId) return sendError(res, 400, 'tripId is required.');
    if (!req.files || req.files.length === 0) return sendError(res, 400, 'No file uploaded.');

    const savedMedia = await Promise.all(
      req.files.map(async (file) => {
        const isVideo = file.mimetype?.startsWith('video/');
        return await Media.create({
          tripId,
          type:       isVideo ? 'video' : 'image',
          url:        file.path,
          publicId:   file.filename,
          caption:    caption || '',
          uploadedBy: req.user._id,
        });
      })
    );

    return sendSuccess(res, 201, 'Media uploaded successfully.', { media: savedMedia });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Get media for a trip
// @route GET /api/media/:tripId
const getMediaByTrip = async (req, res) => {
  try {
    const media = await Media.find({ tripId: req.params.tripId })
      .populate('uploadedBy', 'name')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 200, 'Media fetched.', { media });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// @desc  Delete media
// @route DELETE /api/media/:id
const deleteMedia = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return sendError(res, 404, 'Media not found.');

    if (media.publicId) {
      const resourceType = media.type === 'video' ? 'video' : 'image';
      await cloudinary.uploader.destroy(media.publicId, { resource_type: resourceType });
    }

    await media.deleteOne();
    return sendSuccess(res, 200, 'Media deleted.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { uploadMedia, getMediaByTrip, deleteMedia };