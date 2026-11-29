import { Router } from 'express';
import { getCredentials, createCredential, deleteCredential } from '../controllers/credential.controller.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { credentialSchema } from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);
router.use(requireRole('VETERAN', 'ADMIN'));

router.get('/', getCredentials);
router.post('/', validate(credentialSchema), createCredential);
router.delete('/:id', deleteCredential);

export default router;
