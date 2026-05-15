const express        = require('express');
const router         = express.Router();
const authMiddleware  = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
  createNotification,
  getNotifications,
  markAsRead,
  markAllAsRead,
} = require('../controllers/notificationController');

router.use(authMiddleware);

router.post('/',            adminMiddleware, createNotification);
router.get('/',             getNotifications);
router.put('/read-all',     markAllAsRead);
router.put('/read/:id',     markAsRead);

module.exports = router;