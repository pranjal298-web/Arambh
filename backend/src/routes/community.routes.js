import { Router } from 'express';
import {
  getBuddies,
  getResources,
  getCourses,
  getSpouseOpportunities,
  getStartupResources,
  getCommunityOverview,
} from '../controllers/community.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
router.use(authenticateToken);

router.get('/overview', getCommunityOverview);
router.get('/buddies', getBuddies);
router.get('/resources', getResources);
router.get('/courses', getCourses);
router.get('/spouse-opportunities', getSpouseOpportunities);
router.get('/startup-resources', getStartupResources);

export default router;
