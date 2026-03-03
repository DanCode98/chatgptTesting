import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import {
  listAdminUsers,
  createAdminUser,
  updateAdminUser,
  deleteAdminUser
} from '../controllers/adminUsersController.js';

const router = Router();
router.get('/', auth(['admin']), listAdminUsers);
router.post('/', auth(['admin']), createAdminUser);
router.patch('/:id', auth(['admin']), updateAdminUser);
router.delete('/:id', auth(['admin']), deleteAdminUser);

export default router;
