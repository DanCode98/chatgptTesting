const pool = require('../config/db');

async function countTurnsByEvent(eventId) {
  const [rows] = await pool.execute('SELECT COUNT(*) AS total FROM turns WHERE event_id = ?', [eventId]);
  return rows[0].total;
}

async function findTurnByPhone(eventId, phone) {
  const [rows] = await pool.execute('SELECT * FROM turns WHERE event_id = ? AND phone = ?', [eventId, phone]);
  return rows[0];
}

async function createTurn(data) {
  const [result] = await pool.execute(
    `INSERT INTO turns (event_id, full_name, phone, shift_number, estimated_time, qr_payload, status)
     VALUES (?, ?, ?, ?, ?, ?, 'active')`,
    [data.eventId, data.fullName, data.phone, data.shiftNumber, data.estimatedTime, data.qrPayload]
  );
  return result.insertId;
}

async function findByQrPayload(qrPayload) {
  const [rows] = await pool.execute('SELECT * FROM turns WHERE qr_payload = ?', [qrPayload]);
  return rows[0];
}

async function markAsUsed(turnId) {
  await pool.execute("UPDATE turns SET status = 'used', validated_at = NOW() WHERE id = ?", [turnId]);
}

module.exports = {
  countTurnsByEvent,
  findTurnByPhone,
  createTurn,
  findByQrPayload,
  markAsUsed
};
