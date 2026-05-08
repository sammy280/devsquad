const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/team — all team members with their skills
router.get('/', async (req, res) => {
  try {
    const membersResult = await db.query(
      'SELECT * FROM team_members ORDER BY id'
    );
    const skillsResult = await db.query(
      'SELECT * FROM skills ORDER BY member_id, id'
    );

    const members = membersResult.rows.map((m) => ({
      ...m,
      skills: skillsResult.rows
        .filter((s) => s.member_id === m.id)
        .map((s) => s.skill_name),
    }));

    res.json({ success: true, data: members });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/team/:id — single member
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const memberResult = await db.query(
      'SELECT * FROM team_members WHERE id = $1', [id]
    );
    if (!memberResult.rows.length)
      return res.status(404).json({ success: false, message: 'Not found' });

    const skillsResult = await db.query(
      'SELECT skill_name FROM skills WHERE member_id = $1', [id]
    );
    const member = {
      ...memberResult.rows[0],
      skills: skillsResult.rows.map((s) => s.skill_name),
    };
    res.json({ success: true, data: member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
