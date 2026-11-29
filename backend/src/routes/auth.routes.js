import { Router } from 'express';
import { register, login, logout, getMe, loadSampleProfile, getDemoAccounts, changePassword } from '../controllers/auth.controller.js';
import { authenticateToken } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validate } from '../middleware/validate.js';
import { loadDemoSchema, changePasswordSchema } from '../validators/schemas.js';

const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/logout', authenticateToken, logout);
router.post('/change-password', authenticateToken, validate(changePasswordSchema), changePassword);
router.get('/me', authenticateToken, getMe);
router.get('/demo-accounts', getDemoAccounts);
router.post('/load-sample-profile', authLimiter, validate(loadDemoSchema), loadSampleProfile);

export default router;
