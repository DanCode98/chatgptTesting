import { Router } from 'express';
import { registerTurn } from '../controllers/registrationsController.js';

const router = Router();
router.post('/events/:eventId/register', registerTurn);

export default router;
