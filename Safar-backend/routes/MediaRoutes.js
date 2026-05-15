const express        = require('express');
const router         = express.Router();
const authMiddleware  = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const upload         = require('../middleware/uploadMiddleware');
const { uploadMedia, getMediaByTrip, deleteMedia } = require('../controllers/mediaController');

// Admin only — must be BEFORE /:tripId
router.post('/upload', authMiddleware, adminMiddleware, upload.array('media', 10), uploadMedia);
router.delete('/:id',  authMiddleware, adminMiddleware, deleteMedia);

// Public — must be AFTER /upload
router.get('/:tripId', getMediaByTrip);

module.exports = router;