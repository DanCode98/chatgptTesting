const express = require('express');
const { registerTurn, validateTurn } = require('../controllers/turnController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerTurn);
router.post('/validate', authenticate, authorize('admin', 'operator'), validateTurn);

module.exports = router;
