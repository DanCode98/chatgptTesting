import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { validateTurn } from '../controllers/validationController.js';

const router = Router();
router.post('/qr/validate', auth(['admin', 'operator']), validateTurn);

export default router;
