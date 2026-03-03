import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';
import { generateTurnoQR } from '../services/qrService.js';
import { sendTurnoMessage } from '../services/whatsappService.js';
import { logAudit } from '../services/auditService.js';

function calcEstimatedTime(startTime, turnDurationMinutes, turnoNumero) {
  const [h, m, s] = startTime.split(':').map(Number);
  const base = new Date();
  base.setHours(h, m, s || 0, 0);
  base.setMinutes(base.getMinutes() + turnDurationMinutes * (turnoNumero - 1));
  return base.toTimeString().slice(0, 5);
}

export async function registerTurn(req, res, next) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const { eventId } = req.params;
    const { fullName, phone } = req.body;
    if (!fullName || !phone) throw new HttpError(400, 'fullName y phone son requeridos');

    const [eventRows] = await connection.execute(
      `SELECT id, name, event_date, start_time, max_turns, turn_duration_minutes, status
       FROM events WHERE id = ? FOR UPDATE`,
      [eventId]
    );

    if (!eventRows.length) throw new HttpError(404, 'Evento no existe');
    const event = eventRows[0];
    if (event.status !== 'active') throw new HttpError(400, 'Evento no activo');

    const [dupRows] = await connection.execute(
      `SELECT id FROM event_turns WHERE event_id = ? AND phone = ?`,
      [eventId, phone]
    );
    if (dupRows.length) throw new HttpError(409, 'El teléfono ya está registrado en este evento');

    const [countRows] = await connection.execute(
      `SELECT COUNT(*) AS total FROM event_turns WHERE event_id = ?`,
      [eventId]
    );
    const currentTotal = countRows[0].total;
    if (currentTotal >= event.max_turns) throw new HttpError(409, 'Evento sin cupos disponibles');

    const turnoNumero = currentTotal + 1;
    const estimatedAt = calcEstimatedTime(event.start_time, event.turn_duration_minutes, turnoNumero);
    const qrPayload = {
      eventId: event.id,
      turnoNumero,
      date: event.event_date,
      phone
    };
    const { jsonPayload, qrDataUrl } = await generateTurnoQR(qrPayload);

    const [result] = await connection.execute(
      `INSERT INTO event_turns (event_id, full_name, phone, turno_numero, estimated_time, qr_payload, status)
       VALUES (?, ?, ?, ?, ?, ?, 'active')`,
      [eventId, fullName, phone, turnoNumero, estimatedAt, jsonPayload]
    );

    await connection.commit();

    const delivery = await sendTurnoMessage({
      phone,
      customerName: fullName,
      turnoNumero,
      eventName: event.name,
      estimatedAt,
      qrDataUrl
    });

    await logAudit(null, 'TURN_REGISTERED', { turnId: result.insertId, eventId, phone, provider: delivery.providerMessageId });

    return res.status(201).json({
      turnId: result.insertId,
      turnoNumero,
      estimatedAt,
      eventDate: event.event_date,
      qrDataUrl,
      whatsapp: delivery
    });
  } catch (error) {
    await connection.rollback();
    return next(error);
  } finally {
    connection.release();
  }
}
