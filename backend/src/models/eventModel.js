const pool = require('../config/db');

async function createEvent(data) {
  const [result] = await pool.execute(
    `INSERT INTO events (name, event_date, start_time, max_slots, slot_duration_minutes, status)
     VALUES (?, ?, ?, ?, ?, 'active')`,
    [data.name, data.eventDate, data.startTime, data.maxSlots, data.slotDurationMinutes]
  );
  return result.insertId;
}

async function getEventById(id) {
  const [rows] = await pool.execute('SELECT * FROM events WHERE id = ?', [id]);
  return rows[0];
}

async function listEvents() {
  const [rows] = await pool.execute(
    `SELECT e.*,
      (SELECT COUNT(*) FROM turns t WHERE t.event_id = e.id) AS registered,
      (SELECT COUNT(*) FROM turns t WHERE t.event_id = e.id AND t.status = 'used') AS used_slots
     FROM events e
     ORDER BY e.event_date DESC, e.start_time DESC`
  );
  return rows;
}

async function finalizeEvent(id) {
  await pool.execute("UPDATE events SET status = 'finished' WHERE id = ?", [id]);
}

module.exports = {
  createEvent,
  getEventById,
  listEvents,
  finalizeEvent
};
