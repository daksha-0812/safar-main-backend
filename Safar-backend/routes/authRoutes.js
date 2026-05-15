const express = require('express');
const router  = express.Router();
const {
  signup,
  login,
  getMe,
  updateMe,           // ✅ NEW
  verifyEmail,
  resendVerification,
} = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/signup',              signup);
router.post('/login',               login);
router.get('/me',                   authMiddleware, getMe);
router.put('/update-me',            authMiddleware, updateMe);  // ✅ NEW — Profile page needs this
router.get('/verify-email/:token',  verifyEmail);
router.post('/resend-verification', resendVerification);

module.exports = router;