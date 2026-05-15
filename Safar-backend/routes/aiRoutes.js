const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  generateTrip,
  getFoodRecommendations,
  getStayRecommendations,
  getHiddenGems,
  getPackingList,
  generateStory,
} = require('../controllers/aiController');

router.use(authMiddleware);

router.post('/generate-trip',  generateTrip);
router.post('/food',           getFoodRecommendations);
router.post('/stays',          getStayRecommendations);
router.post('/hidden-gems',    getHiddenGems);
router.post('/packing-list',   getPackingList);
router.post('/story',          generateStory);

module.exports = router;