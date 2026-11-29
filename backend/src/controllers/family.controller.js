import prisma from '../utils/prisma.js';

const getProfile = async (userId) => {
  const profile = await prisma.veteranProfile.findUnique({
    where: { userId },
    include: { familyConsent: true },
  });
  return profile;
};

const ensureConsent = async (profile) => {
  if (profile.familyConsent) return profile.familyConsent;
  return prisma.familyConsent.create({
    data: {
      veteranProfileId: profile.id,
      shareHousingRelocation: false,
      shareJobProgress: false,
      shareInterviewProgress: false,
      shareCareerTransition: false,
    },
  });
};

export const getConsent = async (req, res, next) => {
  try {
    const profile = await getProfile(req.user.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    const consent = await ensureConsent(profile);
    res.json({
      success: true,
      consent,
      defaults: {
        shareHousingRelocation: false,
        shareJobProgress: false,
        shareInterviewProgress: false,
        shareCareerTransition: false,
      },
      privacyNote:
        'Every sharing option is off by default. You can change or revoke any permission at any time. Family members never receive your login credentials or private profile data.',
    });
  } catch (err) {
    next(err);
  }
};

export const updateConsent = async (req, res, next) => {
  try {
    const profile = await getProfile(req.user.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    await ensureConsent(profile);

    const { shareHousingRelocation, shareJobProgress, shareInterviewProgress, shareCareerTransition, spouseName, spouseEmail, notes } = req.body;
    const consent = await prisma.familyConsent.update({
      where: { veteranProfileId: profile.id },
      data: {
        ...(shareHousingRelocation !== undefined && { shareHousingRelocation }),
        ...(shareJobProgress !== undefined && { shareJobProgress }),
        ...(shareInterviewProgress !== undefined && { shareInterviewProgress }),
        ...(shareCareerTransition !== undefined && { shareCareerTransition }),
        ...(spouseName !== undefined && { spouseName }),
        ...(spouseEmail !== undefined && { spouseEmail: spouseEmail || null }),
        ...(notes !== undefined && { notes }),
      },
    });

    res.json({
      success: true,
      message: 'Family sharing preferences saved.',
      consent,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Family-facing summary. This is the enforcement point: data for a disabled
 * category is never queried or returned. No contact details, raw notes or
 * military-specific data are exposed.
 */
export const getSharedSummary = async (req, res, next) => {
  try {
    const profile = await getProfile(req.user.id);
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    const consent = await ensureConsent(profile);

    const sections = [];
    const visibleSections = [];

    if (consent.shareHousingRelocation) {
      visibleSections.push('Housing & relocation');
      sections.push({
        key: 'housing',
        title: 'Relocation & housing',
        content: `Your family can see that the current preferred location is ${profile.location}. Relocation guides and city resources are available in the Family Hub. No address or live location is stored.`,
      });
    }

    if (consent.shareJobProgress) {
      visibleSections.push('Job applications');
      const applications = await prisma.jobApplication.findMany({
        where: { userId: req.user.id },
        include: { job: { select: { title: true, location: true } } },
        orderBy: { updatedAt: 'desc' },
        take: 10,
      });
      sections.push({
        key: 'jobs',
        title: 'Job application progress',
        content: applications.length
          ? `${applications.length} application(s) shared: ${applications
              .map((a) => `${a.job.title} (${a.status.replaceAll('_', ' ').toLowerCase()})`)
              .join('; ')}.`
          : 'No job applications have been recorded yet.',
      });
    }

    if (consent.shareInterviewProgress) {
      visibleSections.push('Interview progress');
      const sessions = await prisma.interviewSession.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: { score: true, createdAt: true },
      });
      sections.push({
        key: 'interviews',
        title: 'Interview practice progress',
        content: sessions.length
          ? `${sessions.length} mock interview session(s) recorded. Latest practice score: ${sessions[0].score}/100. Practice scores are not real employer evaluations.`
          : 'No interview practice sessions have been recorded yet.',
      });
    }

    if (consent.shareCareerTransition) {
      visibleSections.push('Career transition updates');
      const tasks = await prisma.roadmapTask.findMany({ where: { userId: req.user.id } });
      const completed = tasks.filter((t) => t.completed).length;
      sections.push({
        key: 'roadmap',
        title: 'Career transition progress',
        content: tasks.length
          ? `${completed} of ${tasks.length} transition roadmap tasks are complete (${Math.round((completed / tasks.length) * 100)}%).`
          : 'The transition roadmap has not been started yet.',
      });
    }

    res.json({
      success: true,
      sharingEnabled: sections.length > 0,
      visibleSections,
      sections,
      spouseName: consent.spouseName || null,
      message:
        sections.length > 0
          ? 'This is exactly what a linked family view can see based on your current permissions.'
          : 'All sharing is off. Your family dashboard would show no career or relocation information.',
      privacyNote:
        'Consent is enforced by the backend. Disabled categories are not queried or returned, and contact details are never included.',
    });
  } catch (err) {
    next(err);
  }
};
