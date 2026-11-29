import { Router } from 'express';
import { getConsent, updateConsent, getSharedSummary } from '../controllers/family.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { consentSchema } from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);
router.use(requireRole('VETERAN', 'ADMIN'));

router.get('/consent', getConsent);
router.put('/consent', validate(consentSchema), updateConsent);
router.get('/shared-summary', getSharedSummary);

export default router;
