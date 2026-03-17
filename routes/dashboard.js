const router = require('express').Router();
const auth = require('../middleware/auth');
const db = require('../db');

// GET /api/dashboard/stats
router.get('/stats', auth, async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) as totalUsers FROM users');
    const [[{ accessesToday }]] = await db.query(
      "SELECT COUNT(*) as accessesToday FROM access_logs WHERE DATE(created_at) = CURDATE()"
    );
    const [[{ activeAlerts }]] = await db.query(
      "SELECT COUNT(*) as activeAlerts FROM alerts WHERE dismissed = 0"
    );

    const [lastEvents] = await db.query(
      `SELECT al.id, u.name as user, al.door, 
       TIME_FORMAT(al.created_at, '%H:%i') as time, al.granted
       FROM access_logs al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC LIMIT 5`
    );

    res.json({ totalUsers, accessesToday, activeAlerts, doorsOpen: 0, lastEvents });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
