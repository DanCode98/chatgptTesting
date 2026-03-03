import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';
import { logAudit } from '../services/auditService.js';

export async function createEvent(req, res, next) {
  try {
    const { name, eventDate, startTime, maxTurns, turnDurationMinutes = 10 } = req.body;
    if (!name || !eventDate || !startTime || !maxTurns) throw new HttpError(400, 'Faltan campos obligatorios');

    const [result] = await pool.execute(
      `INSERT INTO events (name, event_date, start_time, max_turns, turn_duration_minutes, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, eventDate, startTime, maxTurns, turnDurationMinutes, req.user.id]
    );

    await logAudit(req.user.id, 'EVENT_CREATED', { id: result.insertId, name });
    res.status(201).json({ id: result.insertId, name, eventDate, startTime, maxTurns, turnDurationMinutes });
  } catch (error) {
    next(error);
  }
}

export async function listEvents(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT e.*, 
        COUNT(t.id) AS registered,
        SUM(CASE WHEN t.status = 'used' THEN 1 ELSE 0 END) AS used_turns,
        (e.max_turns - COUNT(t.id)) AS available
      FROM events e
      LEFT JOIN event_turns t ON t.event_id = e.id
      GROUP BY e.id
      ORDER BY e.event_date DESC, e.start_time DESC`
    );

    const now = new Date();
    const classified = rows.map((event) => {
      const eventDateTime = new Date(`${event.event_date.toISOString().slice(0, 10)}T${event.start_time}`);
      let state = 'historial';
      if (eventDateTime > now) state = 'programado';
      if (event.status === 'active') state = 'activo';
      return { ...event, state };
    });

    res.json(classified);
  } catch (error) {
    next(error);
  }
}

export async function updateEventStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['active', 'finished', 'cancelled'].includes(status)) throw new HttpError(400, 'Estado inválido');

    const [result] = await pool.execute(`UPDATE events SET status = ? WHERE id = ?`, [status, id]);
    if (!result.affectedRows) throw new HttpError(404, 'Evento no encontrado');

    await logAudit(req.user.id, 'EVENT_STATUS_UPDATED', { id, status });
    res.json({ message: 'Estado actualizado' });
  } catch (error) {
    next(error);
  }
}
