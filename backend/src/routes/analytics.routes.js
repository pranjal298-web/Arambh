import { Router } from 'express';
import { getVeteranAnalytics, getEmployerAnalytics } from '../controllers/analytics.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/veteran', requireRole('VETERAN', 'ADMIN'), getVeteranAnalytics);
router.get('/employer', requireRole('EMPLOYER', 'ADMIN'), getEmployerAnalytics);

export default router;
