import { Router } from 'express';
import {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  bulkUpdateSkills,
} from '../controllers/skill.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { skillSchema, skillUpdateSchema } from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);
router.use(requireRole('VETERAN', 'ADMIN'));

router.get('/', getSkills);
router.post('/', validate(skillSchema), createSkill);
router.put('/bulk', bulkUpdateSkills);
router.put('/:id', validate(skillUpdateSchema), updateSkill);
router.delete('/:id', deleteSkill);

export default router;
