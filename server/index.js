require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const teamRoutes         = require('./routes/team');
const servicesRoutes     = require('./routes/services');
const projectsRoutes     = require('./routes/projects');
const testimonialsRoutes = require('./routes/testimonials');
const contactRoutes      = require('./routes/contact');

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/team',         teamRoutes);
app.use('/api/services',     servicesRoutes);
app.use('/api/projects',     projectsRoutes);
app.use('/api/testimonials', testimonialsRoutes);
app.use('/api/contact',      contactRoutes);

// Health check
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// 404 handler
app.use((req, res) =>
  res.status(404).json({ success: false, message: `Route ${req.path} not found` })
);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 DevSquad API running at http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health\n`);
});
