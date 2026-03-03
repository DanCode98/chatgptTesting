import pool from '../config/db.js';
import { HttpError } from '../utils/httpError.js';
import { logAudit } from '../services/auditService.js';

export async function validateTurn(req, res, next) {
  try {
    const { qrPayload } = req.body;
    if (!qrPayload) throw new HttpError(400, 'qrPayload es requerido');

    const [rows] = await pool.execute(
      `SELECT id, event_id, turno_numero, full_name, phone, status, validated_at
       FROM event_turns WHERE qr_payload = ?`,
      [qrPayload]
    );

    if (!rows.length) throw new HttpError(404, 'Turno no existe');
    const turn = rows[0];

    if (turn.status === 'used') {
      return res.status(409).json({ message: 'Turno ya usado', turn });
    }
    if (turn.status === 'cancelled') {
      return res.status(409).json({ message: 'Turno cancelado', turn });
    }

    await pool.execute(
      `UPDATE event_turns SET status = 'used', validated_at = NOW() WHERE id = ?`,
      [turn.id]
    );

    await logAudit(req.user.id, 'TURN_VALIDATED', { turnId: turn.id, eventId: turn.event_id });

    return res.json({
      message: 'Turno validado',
      turn: {
        ...turn,
        status: 'used',
        validated_at: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
}
