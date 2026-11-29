import { Router } from 'express';
import {
  createMentorshipRequest,
  getMyMentorshipRequests,
} from '../controllers/mentorship.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { mentorshipRequestSchema } from '../validators/schemas.js';

const router = Router();
router.use(authenticateToken);
router.use(requireRole('VETERAN', 'ADMIN'));

router.get('/', getMyMentorshipRequests);
router.post('/', validate(mentorshipRequestSchema), createMentorshipRequest);

export default router;
