import prisma from '../utils/prisma.js';
import { evaluateInterviewAnswer, getJargonDictionary, translateMilitaryExperience } from '../services/aiService.js';
import {
  DEFAULT_ROADMAP_TASKS,
  QUIZ_QUESTIONS,
  getQuizForClient,
  gradeQuiz,
} from '../services/contentService.js';

const safe = (value = '') => value.replace(/\s+/g, ' ').trim();

const ensureRoadmap = async (userId) => {
  const count = await prisma.roadmapTask.count({ where: { userId } });
  if (count > 0) return;
  await prisma.roadmapTask.createMany({
    data: DEFAULT_ROADMAP_TASKS.map((task) => ({ ...task, userId })),
  });
};

// Feature 7: STAR Case Builder
export const createSTARStory = async (req, res, next) => {
  try {
    const { title, situation, task, action, result } = req.body;
    const translatedAction = translateMilitaryExperience(action);
    const translatedResult = translateMilitaryExperience(result);

    const civilianProjectSummary = `${safe(title) || 'High-Impact Operations Delivery'}: In a complex environment, ${safe(situation).slice(0, 160)} I was responsible for ${safe(task).slice(0, 160)} I ${safe(translatedAction).slice(0, 220)} The outcome: ${safe(translatedResult).slice(0, 220)}`;

    const transferableSkills = [
      'Strategic Planning',
      'Cross-Functional Team Leadership',
      'Crisis Mitigation',
      'Stakeholder Communication',
      'Risk Assessment',
    ].join(', ');

    const story = await prisma.sTARStory.create({
      data: {
        userId: req.user.id,
        title: safe(title) || 'Executive Operations Case Study',
        situation,
        task,
        action,
        result,
        civilianProjectSummary,
        transferableSkills,
      },
    });

    res.status(201).json({
      success: true,
      message: 'STAR story converted into a civilian project story.',
      story,
      isSimulated: true,
    });
  } catch (err) {
    next(err);
  }
};

export const getSTARStories = async (req, res, next) => {
  try {
    const stories = await prisma.sTARStory.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, stories });
  } catch (err) {
    next(err);
  }
};

export const updateSTARStory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.sTARStory.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'STAR story not found or access denied.' });
    }
    const { title, situation, task, action, result } = req.body;
    const civilianProjectSummary = `${safe(title) || existing.title}: In a complex environment, ${safe(situation).slice(0, 160)} I was responsible for ${safe(task).slice(0, 160)} I ${safe(translateMilitaryExperience(action)).slice(0, 220)} The outcome: ${safe(translateMilitaryExperience(result)).slice(0, 220)}`;
    const story = await prisma.sTARStory.update({
      where: { id },
      data: { title, situation, task, action, result, civilianProjectSummary },
    });
    res.json({ success: true, message: 'STAR story updated.', story });
  } catch (err) {
    next(err);
  }
};

export const deleteSTARStory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.sTARStory.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'STAR story not found or access denied.' });
    }
    await prisma.sTARStory.delete({ where: { id } });
    res.json({ success: true, message: 'STAR story deleted.' });
  } catch (err) {
    next(err);
  }
};

// Feature 8: Mock Interviewer & Tone Coach
export const evaluateInterview = async (req, res, next) => {
  try {
    const { question, userAnswer } = req.body;
    const evaluation = evaluateInterviewAnswer({ question, answer: userAnswer });

    const session = await prisma.interviewSession.create({
      data: {
        userId: req.user.id,
        question,
        userAnswer,
        feedback: evaluation.feedback,
        score: evaluation.score,
        toneAnalysis: evaluation.toneAnalysis,
        improvedTone: evaluation.improvedTone,
      },
    });

    res.json({ success: true, session, evaluation });
  } catch (err) {
    next(err);
  }
};

export const getInterviewSessions = async (req, res, next) => {
  try {
    const sessions = await prisma.interviewSession.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    res.json({ success: true, sessions });
  } catch (err) {
    next(err);
  }
};

// Feature 9: Scenario Quiz
export const getQuiz = async (req, res) => {
  res.json({
    success: true,
    questions: getQuizForClient(),
    total: QUIZ_QUESTIONS.length,
    isSimulated: true,
  });
};

export const submitQuizResult = async (req, res, next) => {
  try {
    const { answers } = req.body;
    const result = gradeQuiz(answers);

    await prisma.quizResult.create({
      data: {
        userId: req.user.id,
        score: result.score,
        correctCount: result.correctCount,
        total: result.total,
        answersJson: JSON.stringify(answers),
      },
    });

    res.json({
      success: true,
      ...result,
      isSimulated: true,
      note: 'Practice scenarios only. There is no single “correct” corporate personality.',
    });
  } catch (err) {
    next(err);
  }
};

// Feature 10: Jargon Decoder
export const getJargon = async (req, res, next) => {
  try {
    res.json({ success: true, dictionary: getJargonDictionary(), isSimulated: true });
  } catch (err) {
    next(err);
  }
};

// Feature 13: Roadmap
export const getRoadmapTasks = async (req, res, next) => {
  try {
    await ensureRoadmap(req.user.id);
    const tasks = await prisma.roadmapTask.findMany({
      where: { userId: req.user.id },
      orderBy: [{ phase: 'asc' }, { createdAt: 'asc' }],
    });
    const completed = tasks.filter((t) => t.completed).length;
    res.json({
      success: true,
      tasks,
      progress: {
        completed,
        total: tasks.length,
        percentage: tasks.length ? Math.round((completed / tasks.length) * 100) : 0,
      },
      targetTransitionDate: tasks.find((t) => t.targetDate)?.targetDate || null,
    });
  } catch (err) {
    next(err);
  }
};

export const updateRoadmapTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { completed, targetDate, targetTransitionDate } = req.body;
    const task = await prisma.roadmapTask.findUnique({ where: { id } });
    if (!task || task.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Task not found or access denied.' });
    }

    if (targetTransitionDate !== undefined) {
      await prisma.roadmapTask.updateMany({
        where: { userId: req.user.id },
        data: { targetDate: targetTransitionDate || null },
      });
      const tasks = await prisma.roadmapTask.findMany({
        where: { userId: req.user.id },
        orderBy: [{ phase: 'asc' }, { createdAt: 'asc' }],
      });
      return res.json({ success: true, tasks, message: 'Target transition date saved.' });
    }

    const updated = await prisma.roadmapTask.update({
      where: { id },
      data: {
        completed: completed !== undefined ? Boolean(completed) : task.completed,
        targetDate: targetDate !== undefined ? targetDate : task.targetDate,
        completedAt: completed === true ? new Date() : completed === false ? null : task.completedAt,
      },
    });

    res.json({ success: true, task: updated });
  } catch (err) {
    next(err);
  }
};

export const createRoadmapTask = async (req, res, next) => {
  try {
    const { phase, title, description, category, targetDate } = req.body;
    const task = await prisma.roadmapTask.create({
      data: {
        userId: req.user.id,
        phase: phase || 'DAY_30',
        title,
        description: description || '',
        category: category || 'PROFILE',
        targetDate: targetDate || null,
      },
    });
    res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
};
