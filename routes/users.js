const router = require('express').Router();
const auth = require('../middleware/auth');
const db = require('../db');

// GET /api/users
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, role, rfid, active FROM users ORDER BY name'
    );
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/users
router.post('/', auth, async (req, res) => {
  const { name, role, rfid } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO users (name, role, rfid, active) VALUES (?, ?, ?, 1)',
      [name, role, rfid]
    );
    res.json({ id: result.insertId, name, role, rfid, active: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE /api/users/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
