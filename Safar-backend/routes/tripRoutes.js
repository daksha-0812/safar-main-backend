const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
  createTrip,
  getAllTrips,
  getTripById,
  updateTrip,
  deleteTrip,
} = require('../controllers/tripController');

// Public
router.get('/',    getAllTrips);
router.get('/:id', getTripById);

// Admin only
router.post('/',      authMiddleware, adminMiddleware, createTrip);
router.put('/:id',    authMiddleware, adminMiddleware, updateTrip);
router.delete('/:id', authMiddleware, adminMiddleware, deleteTrip);

module.exports = router;