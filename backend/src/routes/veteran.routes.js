import { Router } from 'express';
import {
  getVeteranProfile,
  updateVeteranProfile,
  publishProfile,
  unpublishProfile,
  sanitizeText,
  generateLinkedIn,
} from '../controllers/veteran.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  updateProfileSchema,
  publishProfileSchema,
  sanitizeSchema,
  linkedInSchema,
} from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);
router.use(requireRole('VETERAN', 'ADMIN'));

router.get('/profile', getVeteranProfile);
router.put('/profile', validate(updateProfileSchema), updateVeteranProfile);
router.post('/profile/publish', validate(publishProfileSchema), publishProfile);
router.post('/profile/unpublish', unpublishProfile);
router.post('/sanitize', validate(sanitizeSchema), sanitizeText);
router.post('/linkedin-bio', validate(linkedInSchema), generateLinkedIn);

export default router;
