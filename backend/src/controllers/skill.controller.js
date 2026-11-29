import prisma from '../utils/prisma.js';

export const getSkills = async (req, res, next) => {
  try {
    const veteranProfile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found' });
    }

    const skills = await prisma.skill.findMany({
      where: { veteranProfileId: veteranProfile.id },
      orderBy: { radarScore: 'desc' },
    });

    res.json({ success: true, skills });
  } catch (err) {
    next(err);
  }
};

export const createSkill = async (req, res, next) => {
  try {
    const { name, category, militaryEquivalent, proficiency, radarScore } = req.body;

    const veteranProfile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!veteranProfile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found' });
    }

    const skill = await prisma.skill.create({
      data: {
        veteranProfileId: veteranProfile.id,
        name,
        category: category || 'OPERATIONAL',
        militaryEquivalent: militaryEquivalent || '',
        proficiency: proficiency !== undefined ? Number(proficiency) : 80,
        radarScore: radarScore !== undefined ? Number(radarScore) : 80,
      },
    });

    res.status(201).json({ success: true, message: 'Skill added', skill });
  } catch (err) {
    next(err);
  }
};

export const updateSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, category, militaryEquivalent, proficiency, radarScore } = req.body;

    const existingSkill = await prisma.skill.findUnique({
      where: { id },
      include: { veteranProfile: true },
    });

    if (!existingSkill || existingSkill.veteranProfile.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Skill not found or access denied.' });
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: {
        name,
        category,
        militaryEquivalent,
        proficiency: proficiency !== undefined ? Number(proficiency) : undefined,
        radarScore: radarScore !== undefined ? Number(radarScore) : undefined,
      },
    });

    res.json({ success: true, message: 'Skill updated', skill: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.skill.findUnique({
      where: { id },
      include: { veteranProfile: true },
    });

    if (!existing || existing.veteranProfile.userId !== req.user.id) {
      return res.status(404).json({ success: false, message: 'Skill not found or access denied.' });
    }

    await prisma.skill.delete({ where: { id } });
    res.json({ success: true, message: 'Skill removed' });
  } catch (err) {
    next(err);
  }
};

export const bulkUpdateSkills = async (req, res, next) => {
  try {
    const updates = Array.isArray(req.body?.skills) ? req.body.skills : [];
    const profile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    const updated = [];
    for (const item of updates) {
      if (!item?.id) continue;
      const existing = await prisma.skill.findUnique({ where: { id: item.id } });
      if (!existing || existing.veteranProfileId !== profile.id) continue;
      const score = Math.max(0, Math.min(100, Number(item.radarScore ?? existing.radarScore)));
      updated.push(
        await prisma.skill.update({
          where: { id: item.id },
          data: { radarScore: score, proficiency: score },
        })
      );
    }
    res.json({ success: true, message: 'Skill scores saved.', skills: updated });
  } catch (err) {
    next(err);
  }
};
