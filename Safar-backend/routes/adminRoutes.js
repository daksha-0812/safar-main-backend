const express        = require('express');
const router         = express.Router();
const authMiddleware  = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
  getDashboardStats,
  getAllUsers,
  toggleUserStatus,
  deleteUser,
} = require('../controllers/adminController');

router.use(authMiddleware, adminMiddleware);

router.get('/stats',             getDashboardStats);
router.get('/users',             getAllUsers);
router.put('/users/:id/disable', toggleUserStatus);
router.delete('/users/:id',      deleteUser);

module.exports = router;