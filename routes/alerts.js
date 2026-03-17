const router = require('express').Router();
const auth = require('../middleware/auth');
const db = require('../db');

// GET /api/alerts
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, type, message, level,
       TIME_FORMAT(created_at, '%H:%i') as time, dismissed
       FROM alerts ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PUT /api/alerts/:id/dismiss
router.put('/:id/dismiss', auth, async (req, res) => {
  try {
    await db.query('UPDATE alerts SET dismissed = 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
