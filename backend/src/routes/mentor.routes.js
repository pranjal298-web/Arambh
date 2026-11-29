import { Router } from 'express';
import { getMentors } from '../controllers/mentorship.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);
router.get('/', getMentors);

export default router;
