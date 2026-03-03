const express = require('express');
const { createEvent, listEvents, finalizeEvent } = require('../controllers/eventController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, listEvents);
router.post('/', authenticate, authorize('admin', 'operator'), createEvent);
router.patch('/:id/finalize', authenticate, authorize('admin', 'operator'), finalizeEvent);

module.exports = router;
