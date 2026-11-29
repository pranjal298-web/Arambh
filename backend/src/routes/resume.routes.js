import { Router } from 'express';
import {
  getResumes,
  getResume,
  createResume,
  updateResume,
  deleteResume,
  translateBullet,
  translateBullets,
  generateSummary,
} from '../controllers/resume.controller.js';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { resumeSchema, resumeGenerateSchema } from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);

router.get('/', getResumes);
router.post('/', validate(resumeSchema), createResume);
router.post('/generate-summary', validate(resumeGenerateSchema), generateSummary);
router.post('/translate-bullet', translateBullet);
router.post('/translate-bullets', translateBullets);
router.get('/:id', getResume);
router.put('/:id', validate(resumeSchema.partial()), updateResume);
router.delete('/:id', deleteResume);

export default router;
