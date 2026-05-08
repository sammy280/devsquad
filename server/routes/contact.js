const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../db');

// POST /api/contact
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, subject, message } = req.body;

    try {
      const result = await db.query(
        `INSERT INTO contact_submissions (name, email, subject, message)
         VALUES ($1, $2, $3, $4) RETURNING id, created_at`,
        [name, email, subject || null, message]
      );

      res.status(201).json({
        success: true,
        message: 'Message received! We will get back to you within 24 hours.',
        data: { id: result.rows[0].id, created_at: result.rows[0].created_at },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to send message. Please try again.' });
    }
  }
);

// GET /api/contact — admin: list all submissions
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM contact_submissions ORDER BY created_at DESC'
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// PATCH /api/contact/:id/status
router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  const allowed = ['new', 'read', 'replied'];
  if (!allowed.includes(status))
    return res.status(400).json({ success: false, message: 'Invalid status' });

  try {
    await db.query(
      'UPDATE contact_submissions SET status=$1 WHERE id=$2',
      [status, req.params.id]
    );
    res.json({ success: true, message: 'Status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
