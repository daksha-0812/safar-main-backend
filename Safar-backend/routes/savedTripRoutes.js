const express       = require('express');
const router        = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { saveTrip, getSavedTrips, removeSavedTrip } = require('../controllers/savedTripController');

router.use(authMiddleware);

router.post('/',      saveTrip);
router.get('/',       getSavedTrips);
router.delete('/:id', removeSavedTrip);

module.exports = router;