import prisma from '../utils/prisma.js';
import { generateResumeSummary, translateMilitaryExperience, translateBulletList } from '../services/aiService.js';

const parseJson = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const getResumes = async (req, res, next) => {
  try {
    const veteranProfile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    const resumes = await prisma.resume.findMany({
      where: { veteranProfileId: veteranProfile.id },
      orderBy: { updatedAt: 'desc' },
    });
    res.json({ success: true, resumes });
  } catch (err) {
    next(err);
  }
};

export const getResume = async (req, res, next) => {
  try {
    const resume = await prisma.resume.findUnique({
      where: { id: req.params.id },
      include: { veteranProfile: { select: { userId: true } } },
    });
    if (!resume || resume.veteranProfile.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Resume not found or access denied.' });
    }
    const { veteranProfile, ...safeResume } = resume;
    res.json({ success: true, resume: safeResume });
  } catch (err) {
    next(err);
  }
};

export const createResume = async (req, res, next) => {
  try {
    const { title, summary, experience, education, skills, certifications, isPublished, userApproved } = req.body;
    const veteranProfile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }

    if (isPublished && !userApproved) {
      return res.status(400).json({
        success: false,
        message: 'You must review and explicitly approve this resume before publishing it.',
      });
    }

    const resume = await prisma.resume.create({
      data: {
        veteranProfileId: veteranProfile.id,
        title: title || 'Civilian Career Resume',
        summary: summary || '',
        experienceJson: typeof experience === 'string' ? experience : JSON.stringify(experience || []),
        educationJson: typeof education === 'string' ? education : JSON.stringify(education || []),
        skillsJson: typeof skills === 'string' ? skills : JSON.stringify(skills || []),
        certificationsJson:
          typeof certifications === 'string' ? certifications : JSON.stringify(certifications || []),
        isPublished: Boolean(isPublished && userApproved),
        userApproved: Boolean(userApproved),
      },
    });

    res.status(201).json({ success: true, message: 'Resume saved as a private draft.', resume });
  } catch (err) {
    next(err);
  }
};

export const updateResume = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, summary, experience, education, skills, certifications, isPublished, userApproved } = req.body;
    const existing = await prisma.resume.findUnique({
      where: { id },
      include: { veteranProfile: { select: { userId: true } } },
    });
    if (!existing || existing.veteranProfile.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Resume not found or access denied.' });
    }

    const effectiveApproved = userApproved !== undefined ? Boolean(userApproved) : existing.userApproved;
    const effectivePublished = isPublished !== undefined ? Boolean(isPublished) : existing.isPublished;
    if (effectivePublished && !effectiveApproved) {
      return res.status(400).json({
        success: false,
        message: 'You must review and explicitly approve this resume before publishing it.',
      });
    }

    const updated = await prisma.resume.update({
      where: { id },
      data: {
        title,
        summary,
        experienceJson:
          experience !== undefined
            ? typeof experience === 'string'
              ? experience
              : JSON.stringify(experience)
            : undefined,
        educationJson:
          education !== undefined
            ? typeof education === 'string'
              ? education
              : JSON.stringify(education)
            : undefined,
        skillsJson:
          skills !== undefined ? (typeof skills === 'string' ? skills : JSON.stringify(skills)) : undefined,
        certificationsJson:
          certifications !== undefined
            ? typeof certifications === 'string'
              ? certifications
              : JSON.stringify(certifications)
            : undefined,
        isPublished: isPublished !== undefined ? Boolean(isPublished && effectiveApproved) : undefined,
        userApproved: userApproved !== undefined ? Boolean(userApproved) : undefined,
      },
    });

    res.json({ success: true, message: 'Resume updated.', resume: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteResume = async (req, res, next) => {
  try {
    const existing = await prisma.resume.findUnique({
      where: { id: req.params.id },
      include: { veteranProfile: { select: { userId: true } } },
    });
    if (!existing || existing.veteranProfile.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Resume not found or access denied.' });
    }
    await prisma.resume.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Resume deleted.' });
  } catch (err) {
    next(err);
  }
};

export const translateBullet = async (req, res, next) => {
  try {
    const { bulletText } = req.body;
    if (!bulletText || typeof bulletText !== 'string') {
      return res.status(400).json({ success: false, message: 'Bullet text is required.' });
    }
    const translated = translateMilitaryExperience(bulletText);
    res.json({
      success: true,
      original: bulletText,
      translated,
      isSimulated: true,
    });
  } catch (err) {
    next(err);
  }
};

export const generateSummary = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
      include: { skills: true },
    });
    const { rank, corps, yearsOfService, targetRole, experience } = req.body;
    const generated = generateResumeSummary({
      rank: rank || profile?.rank,
      corps: corps || profile?.corps,
      yearsOfService: yearsOfService ?? profile?.yearsOfService,
      targetRole: targetRole || profile?.targetRoles?.split(',')[0] || 'Operations Leadership',
      experience: experience || profile?.bio || '',
    });
    res.json({ success: true, ...generated });
  } catch (err) {
    next(err);
  }
};

export const translateBullets = async (req, res, next) => {
  try {
    const bullets = Array.isArray(req.body?.bullets) ? req.body.bullets : [];
    res.json({ success: true, translated: translateBulletList(bullets), isSimulated: true });
  } catch (err) {
    next(err);
  }
};

export const getResumeData = (resume) => ({
  ...resume,
  experience: parseJson(resume.experienceJson, []),
  education: parseJson(resume.educationJson, []),
  skills: parseJson(resume.skillsJson, []),
  certifications: parseJson(resume.certificationsJson, []),
});
