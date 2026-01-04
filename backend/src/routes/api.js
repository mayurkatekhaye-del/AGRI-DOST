const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

function authMiddleware(req, res, next) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: 'Missing token' });
  const token = h.split(' ')[1];
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    next();
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
}

router.get('/me', authMiddleware, async (req, res) => {
  const r = await global.db.query('SELECT id,username,role FROM users WHERE id=$1', [req.user.sub]);
  res.json({ user: r.rows[0] });
});

router.get('/farms', authMiddleware, async (req, res) => {
  const r = await global.db.query('SELECT * FROM farms WHERE owner_id=$1', [req.user.sub]);
  res.json({ farms: r.rows });
});

router.post('/farms', authMiddleware, async (req, res) => {
  const { name, location } = req.body;
  const r = await global.db.query('INSERT INTO farms(owner_id,name,location) VALUES($1,$2,$3) RETURNING *', [req.user.sub, name, location]);
  res.json({ farm: r.rows[0] });
});

// sensor data query (recent)
router.get('/sensors/recent', authMiddleware, async (req, res) => {
  const r = await global.db.query('SELECT * FROM sensor_data ORDER BY time DESC LIMIT 200');
  res.json({ rows: r.rows });
});

module.exports = router;
