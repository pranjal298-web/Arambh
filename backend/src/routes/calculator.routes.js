import { Router } from 'express';
import {
  calculateCertificationROI,
  calculateSalaryEquivalency,
  getCertifications,
} from '../controllers/calculator.controller.js';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { certificationRoiSchema, salaryEquivalencySchema } from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);

router.get('/certifications', getCertifications);
router.post('/certification-roi', validate(certificationRoiSchema), calculateCertificationROI);
router.post('/salary-equivalency', validate(salaryEquivalencySchema), calculateSalaryEquivalency);

export default router;
