const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/services
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM services ORDER BY sort_order'
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
