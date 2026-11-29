import prisma from '../utils/prisma.js';
import { sanitizeMilitaryText, generateLinkedInProfile } from '../services/aiService.js';

export const getVeteranProfile = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
      include: {
        skills: { orderBy: { radarScore: 'desc' } },
        resumes: { orderBy: { updatedAt: 'desc' } },
        credentials: { orderBy: { createdAt: 'desc' } },
        familyConsent: true,
        user: { select: { id: true, name: true, email: true, role: true, createdAt: true } },
      },
    });

    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }

    res.json({ success: true, profile });
  } catch (err) {
    next(err);
  }
};

export const updateVeteranProfile = async (req, res, next) => {
  try {
    const {
      rank,
      corps,
      yearsOfService,
      bio,
      linkedInHeadline,
      linkedinAbout,
      targetRoles,
      location,
      phone,
      avatar,
    } = req.body;

    const profile = await prisma.veteranProfile.upsert({
      where: { userId: req.user.id },
      update: {
        rank,
        corps,
        yearsOfService,
        bio,
        linkedInHeadline,
        linkedinAbout,
        targetRoles,
        location,
        phone,
        avatar,
      },
      create: {
        userId: req.user.id,
        rank: rank || 'Officer',
        corps: corps || 'Armed Forces',
        yearsOfService: yearsOfService ?? 5,
        bio: bio || '',
        location: location || 'Pune, Maharashtra',
        targetRoles: targetRoles || '',
      },
      include: { skills: true, familyConsent: true, credentials: true, resumes: true },
    });

    res.json({ success: true, message: 'Profile updated.', profile });
  } catch (err) {
    next(err);
  }
};

export const publishProfile = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
      include: { resumes: true },
    });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Complete your profile before publishing.' });
    }
    if (!profile.bio || profile.bio.trim().length < 20) {
      return res.status(400).json({
        success: false,
        message: 'Add a professional summary before publishing so recruiters understand your background.',
      });
    }

    const updated = await prisma.veteranProfile.update({
      where: { userId: req.user.id },
      data: { published: true, approvedForPublish: true },
    });

    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Profile published',
        message: 'Your approved profile is now discoverable by signed-in employer accounts. You can unpublish at any time.',
        type: 'SECURITY',
      },
    });

    res.json({
      success: true,
      message: 'Profile published. It is now discoverable by employer accounts on Arambh.',
      published: updated.published,
      approvedForPublish: updated.approvedForPublish,
    });
  } catch (err) {
    next(err);
  }
};

export const unpublishProfile = async (req, res, next) => {
  try {
    const updated = await prisma.veteranProfile.update({
      where: { userId: req.user.id },
      data: { published: false, approvedForPublish: false },
    });

    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Profile unpublished',
        message: 'Your profile is no longer visible to employers. Publishing again will require a fresh approval.',
        type: 'SECURITY',
      },
    });

    res.json({
      success: true,
      message: 'Profile unpublished. Recruiters can no longer discover it.',
      published: updated.published,
    });
  } catch (err) {
    next(err);
  }
};

export const sanitizeText = async (req, res, next) => {
  try {
    const { text } = req.body;
    res.json({ success: true, ...sanitizeMilitaryText(text) });
  } catch (err) {
    next(err);
  }
};

export const generateLinkedIn = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    const { name, rank, corps, yearsOfService, targetRole } = req.body;
    const generated = generateLinkedInProfile({
      name: name || req.user.name,
      rank: rank || profile?.rank,
      corps: corps || profile?.corps,
      yearsOfService: yearsOfService ?? profile?.yearsOfService,
      targetRole: targetRole || profile?.targetRoles?.split(',')[0],
    });
    res.json({ success: true, ...generated });
  } catch (err) {
    next(err);
  }
};
