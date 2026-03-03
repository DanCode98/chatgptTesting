const eventModel = require('../models/eventModel');
const { auditLog } = require('../utils/audit');

async function createEvent(req, res, next) {
  try {
    const id = await eventModel.createEvent(req.body);
    await auditLog('CREATE_EVENT', { eventId: id }, req.user.id);
    return res.status(201).json({ id });
  } catch (error) {
    return next(error);
  }
}

async function listEvents(req, res, next) {
  try {
    const events = await eventModel.listEvents();
    return res.json(events);
  } catch (error) {
    return next(error);
  }
}

async function finalizeEvent(req, res, next) {
  try {
    await eventModel.finalizeEvent(req.params.id);
    await auditLog('FINALIZE_EVENT', { eventId: req.params.id }, req.user.id);
    return res.json({ message: 'Evento finalizado' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createEvent, listEvents, finalizeEvent };
