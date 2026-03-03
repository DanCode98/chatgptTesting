import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { createEvent, listEvents, updateEventStatus } from '../controllers/eventsController.js';

const router = Router();
router.get('/', auth(['admin', 'operator']), listEvents);
router.post('/', auth(['admin', 'operator']), createEvent);
router.patch('/:id/status', auth(['admin', 'operator']), updateEventStatus);

export default router;
