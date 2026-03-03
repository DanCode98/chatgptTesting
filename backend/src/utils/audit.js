const pool = require('../config/db');

async function auditLog(action, details, userId = null) {
  await pool.execute(
    'INSERT INTO audit_logs (user_id, action, details) VALUES (?, ?, ?)',
    [userId, action, JSON.stringify(details)]
  );
}

module.exports = { auditLog };
