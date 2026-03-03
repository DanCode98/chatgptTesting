const eventModel = require('../models/eventModel');
const turnModel = require('../models/turnModel');
const { generateQr } = require('../services/qrService');
const { sendTurnConfirmation } = require('../services/whatsappService');
const { auditLog } = require('../utils/audit');

function calculateEstimatedTime(startTime, durationMinutes, shiftNumber) {
  const [hour, minute] = startTime.split(':').map(Number);
  const date = new Date();
  date.setHours(hour, minute + durationMinutes * (shiftNumber - 1), 0, 0);
  return date.toTimeString().slice(0, 5);
}

async function registerTurn(req, res, next) {
  try {
    const { eventId, fullName, phone } = req.body;

    const event = await eventModel.getEventById(eventId);
    if (!event || event.status !== 'active') {
      return res.status(404).json({ message: 'Evento no disponible' });
    }

    const existing = await turnModel.findTurnByPhone(eventId, phone);
    if (existing) {
      return res.status(409).json({ message: 'El teléfono ya está registrado en este evento' });
    }

    const totalTurns = await turnModel.countTurnsByEvent(eventId);
    if (totalTurns >= event.max_slots) {
      return res.status(400).json({ message: 'Evento sin turnos disponibles' });
    }

    const shiftNumber = totalTurns + 1;
    const estimatedTime = calculateEstimatedTime(event.start_time, event.slot_duration_minutes, shiftNumber);
    const qrPayloadObject = {
      eventId,
      shiftNumber,
      eventDate: event.event_date,
      phone
    };

    const { qrText, dataUrl } = await generateQr(qrPayloadObject);

    const turnId = await turnModel.createTurn({
      eventId,
      fullName,
      phone,
      shiftNumber,
      estimatedTime,
      qrPayload: qrText
    });

    await sendTurnConfirmation({
      phone,
      eventName: event.name,
      shiftNumber,
      estimatedTime,
      qrCodeDataUrl: dataUrl
    });

    await auditLog('REGISTER_TURN', { eventId, turnId, phone }, null);

    return res.status(201).json({
      turnId,
      shiftNumber,
      estimatedTime,
      qrCodeDataUrl: dataUrl
    });
  } catch (error) {
    return next(error);
  }
}

async function validateTurn(req, res, next) {
  try {
    const { qrPayload } = req.body;
    const turn = await turnModel.findByQrPayload(qrPayload);

    if (!turn) {
      return res.status(404).json({ message: 'Turno no encontrado' });
    }

    if (turn.status === 'used') {
      return res.status(409).json({ message: 'Turno ya utilizado', turn });
    }

    if (turn.status === 'cancelled') {
      return res.status(400).json({ message: 'Turno cancelado', turn });
    }

    await turnModel.markAsUsed(turn.id);
    await auditLog('VALIDATE_TURN', { turnId: turn.id }, req.user?.id || null);

    return res.json({ message: 'Turno válido y marcado como usado', turnId: turn.id });
  } catch (error) {
    return next(error);
  }
}

module.exports = { registerTurn, validateTurn };
