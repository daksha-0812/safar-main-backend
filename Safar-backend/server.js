const express = require('express');
const dotenv  = require('dotenv');
const cors    = require('cors');
const dns     = require('dns');
const connectDB    = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config();

const app = express();

connectDB();

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: 'http://localhost:5173',   // Allow Vite frontend
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/auth',          require('./routes/authRoutes'));
app.use('/api/trips',         require('./routes/tripRoutes'));
app.use('/api/ai',            require('./routes/aiRoutes'));
app.use('/api/media',         require('./routes/MediaRoutes'));       // ✅ FIXED: was 'mediaRoutes' (wrong case)
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/save-trip',     require('./routes/savedTripRoutes'));
app.use('/api/admin',         require('./routes/adminRoutes'));
app.use('/api/weather',       require('./routes/weatherRoutes'));

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🌍 SAFAR API is running!', status: 'OK' });
});

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// ── Error handler (must be last) ──────────────────────────────────────────────
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 SAFAR Server running on http://localhost:${PORT}`);
});