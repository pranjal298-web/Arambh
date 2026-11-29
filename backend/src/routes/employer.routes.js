import { Router } from 'express';
import {
  getEmployers,
  getJobs,
  getMyJobs,
  createJob,
  updateJob,
  deleteJob,
  translateJobDescription,
  getCandidates,
  getCandidateById,
  createApplication,
  getApplications,
  updateApplicationStatus,
  getCandidateMatchCount,
} from '../controllers/employer.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  jobSchema,
  jobUpdateSchema,
  translateJdSchema,
  applicationSchema,
  applicationStatusSchema,
} from '../validators/schemas.js';

const router = Router();
router.use(authenticateToken);

router.get('/', getEmployers);
router.get('/jobs', getJobs);
router.get('/jobs/mine', requireRole('EMPLOYER', 'ADMIN'), getMyJobs);
router.post('/jobs', requireRole('EMPLOYER', 'ADMIN'), validate(jobSchema), createJob);
router.put('/jobs/:id', requireRole('EMPLOYER', 'ADMIN'), validate(jobUpdateSchema), updateJob);
router.delete('/jobs/:id', requireRole('EMPLOYER', 'ADMIN'), deleteJob);

router.post('/translate-jd', validate(translateJdSchema), translateJobDescription);

router.get('/candidates', requireRole('EMPLOYER', 'ADMIN'), getCandidates);
router.get('/candidates/:id', requireRole('EMPLOYER', 'ADMIN'), getCandidateById);
router.get('/candidate-match-count', requireRole('EMPLOYER', 'ADMIN'), getCandidateMatchCount);

router.post('/applications', requireRole('VETERAN', 'ADMIN'), validate(applicationSchema), createApplication);
router.get('/applications', getApplications);
router.patch(
  '/applications/:id/status',
  requireRole('EMPLOYER', 'ADMIN'),
  validate(applicationStatusSchema),
  updateApplicationStatus
);

export default router;
