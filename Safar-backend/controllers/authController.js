const User          = require('../models/User');
const generateToken = require('../utils/generateToken');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const { sendVerificationEmail, sendWelcomeEmail } = require('../services/emailService');

// ── SIGNUP ──────────────────────────────────────────────────────────────────
const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      return sendError(res, 400, 'Name, email and password are required.');

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return sendError(res, 400, 'An account with this email already exists.');

    const assignedRole =
      role === 'admin' && req.headers['x-admin-secret'] === process.env.ADMIN_SECRET
        ? 'admin'
        : 'user';

    const user = await User.create({ name, email, password, role: assignedRole });

    const verificationToken = user.generateVerificationToken();
    await user.save();

    await sendVerificationEmail(email, name, verificationToken);

    return sendSuccess(res, 201,
      'Account created! Please check your email to verify your account.', {
        user: { _id: user._id, name: user.name, email: user.email,
                role: user.role, isVerified: user.isVerified },
    });
  } catch (error) {
    console.log('SIGNUP ERROR:', error.message);
    return sendError(res, 500, error.message);
  }
};

// ── VERIFY EMAIL ─────────────────────────────────────────────────────────────
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.send(`
        <html><body style="font-family:Arial;text-align:center;padding:50px;background:#0f172a;color:white;">
          <h2 style="color:#f87171;">❌ Invalid or expired verification link.</h2>
          <p>Please request a new verification email.</p>
        </body></html>
      `);
    }

    user.isVerified = true;
    user.verificationToken = null;
    user.verificationTokenExpiry = null;
    await user.save();

    await sendWelcomeEmail(user.email, user.name);

    return res.send(`
      <html><body style="font-family:Arial;text-align:center;padding:50px;background:#0f172a;color:white;">
        <h2 style="color:#5eead4;">✅ Email Verified Successfully!</h2>
        <p>Your SAFAR account is now active.</p>
        <a href="http://localhost:5173/login"
           style="background:linear-gradient(135deg,#0d9488,#3b82f6);color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">
          Login to SAFAR
        </a>
      </body></html>
    `);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── RESEND VERIFICATION ───────────────────────────────────────────────────────
const resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return sendError(res, 400, 'Email is required.');

    const user = await User.findOne({ email });
    if (!user)    return sendError(res, 404, 'User not found.');
    if (user.isVerified) return sendError(res, 400, 'Email already verified.');

    const token = user.generateVerificationToken();
    await user.save();

    await sendVerificationEmail(email, user.name, token);
    return sendSuccess(res, 200, 'Verification email resent.', {});
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── LOGIN ─────────────────────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return sendError(res, 400, 'Email and password are required.');

    const user = await User.findOne({ email }).select('+password');
    if (!user) return sendError(res, 401, 'Invalid email or password.');

    if (user.isDisabled)
      return sendError(res, 403, 'Your account has been disabled.');

    if (!user.isVerified)
      return sendError(res, 403,
        'Please verify your email before logging in. Check your inbox.');

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return sendError(res, 401, 'Invalid email or password.');

    const token = generateToken(user._id, user.role);

    return sendSuccess(res, 200, 'Login successful.', {
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.log('LOGIN ERROR:', error.message);
    return sendError(res, 500, error.message);
  }
};

// ── GET ME ────────────────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    return sendSuccess(res, 200, 'User fetched.', { user });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// ── UPDATE ME (Profile) ───────────────────────────────────────────────────────
// ✅ NEW — was missing, caused Profile page to fail
const updateMe = async (req, res) => {
  try {
    const { name, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, avatar },
      { new: true, runValidators: true }
    );

    return sendSuccess(res, 200, 'Profile updated.', { user });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = { signup, login, getMe, updateMe, verifyEmail, resendVerification };
