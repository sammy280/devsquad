const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/projects?featured=true&category=EdTech
router.get('/', async (req, res) => {
  try {
    const { featured, category } = req.query;
    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (featured === 'true') {
      params.push(true);
      query += ` AND featured = $${params.length}`;
    }
    if (category) {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }
    query += ' ORDER BY created_at DESC';

    const result = await db.query(query, params);
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/projects/:id
router.get('/:id', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM projects WHERE id = $1', [req.params.id]
    );
    if (!result.rows.length)
      return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
