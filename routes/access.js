const router = require('express').Router();
const auth = require('../middleware/auth');
const db = require('../db');

// GET /api/access/history
router.get('/history', auth, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;
  const offset = (page - 1) * limit;
  try {
    const [data] = await db.query(
      `SELECT al.id, u.name as user, al.door,
       DATE_FORMAT(al.created_at, '%Y-%m-%d %H:%i') as time, al.granted
       FROM access_logs al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    const [[{ total }]] = await db.query('SELECT COUNT(*) as total FROM access_logs');
    res.json({ data, total, page });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/access/validate
router.post('/validate', auth, async (req, res) => {
  const { rfidCode } = req.body;
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE rfid = ? AND active = 1', [rfidCode]
    );

    const granted = rows.length > 0;
    const user = granted ? rows[0] : null;
    const door = 'Entrée principale';

    // Log l'accès
    await db.query(
      'INSERT INTO access_logs (user_id, door, granted) VALUES (?, ?, ?)',
      [user?.id || null, door, granted]
    );

    res.json({
      granted,
      user: user?.name || 'Inconnu',
      door,
      timestamp: new Date().toLocaleString('fr-FR'),
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
