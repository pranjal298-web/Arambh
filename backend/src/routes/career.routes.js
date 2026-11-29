import { Router } from 'express';
import {
  createSTARStory,
  getSTARStories,
  updateSTARStory,
  deleteSTARStory,
  evaluateInterview,
  getInterviewSessions,
  getQuiz,
  submitQuizResult,
  getJargon,
  getRoadmapTasks,
  updateRoadmapTask,
  createRoadmapTask,
} from '../controllers/career.controller.js';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  starSchema,
  interviewSchema,
  quizSubmitSchema,
  roadmapTaskSchema,
  roadmapUpdateSchema,
} from '../validators/schemas.js';

const router = Router();

router.use(authenticateToken);

router.post('/star-story', validate(starSchema), createSTARStory);
router.get('/star-story', getSTARStories);
router.put('/star-story/:id', validate(starSchema.partial()), updateSTARStory);
router.delete('/star-story/:id', deleteSTARStory);

router.post('/interview-feedback', validate(interviewSchema), evaluateInterview);
router.get('/interview-sessions', getInterviewSessions);

router.get('/quiz', getQuiz);
router.post('/quiz-result', validate(quizSubmitSchema), submitQuizResult);

router.get('/jargon', getJargon);

router.get('/roadmap', getRoadmapTasks);
router.post('/roadmap', validate(roadmapTaskSchema), createRoadmapTask);
router.put('/roadmap/:id', validate(roadmapUpdateSchema), updateRoadmapTask);

export default router;
