import prisma from '../utils/prisma.js';

export const getVeteranAnalytics = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findUnique({
      where: { userId: req.user.id },
      include: {
        skills: true,
        resumes: true,
        credentials: true,
        familyConsent: true,
      },
    });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }

    const [applications, interviews, roadmapTasks, notifications] = await Promise.all([
      prisma.jobApplication.findMany({
        where: { userId: req.user.id },
        include: { job: { include: { employer: { select: { companyName: true } } } } },
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.interviewSession.findMany({ where: { userId: req.user.id }, orderBy: { createdAt: 'desc' } }),
      prisma.roadmapTask.findMany({ where: { userId: req.user.id } }),
      prisma.notification.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        take: 8,
      }),
    ]);

    const completedTasks = roadmapTasks.filter((t) => t.completed).length;
    const profileChecks = [
      Boolean(profile.bio && profile.bio.length > 40),
      Boolean(profile.targetRoles),
      profile.skills.length >= 3,
      profile.resumes.length > 0,
      profile.credentials.length > 0,
      Boolean(profile.familyConsent),
    ];
    const completeness = Math.round((profileChecks.filter(Boolean).length / profileChecks.length) * 100);
    const avgInterview = interviews.length
      ? Math.round(interviews.reduce((sum, i) => sum + i.score, 0) / interviews.length)
      : 0;
    const avgSkill = profile.skills.length
      ? Math.round(profile.skills.reduce((sum, s) => sum + s.radarScore, 0) / profile.skills.length)
      : 0;

    const pipeline = ['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED'].map((status) => ({
      status,
      count: applications.filter((a) => a.status === status).length,
    }));

    res.json({
      success: true,
      analytics: {
        profileCompleteness: completeness,
        published: profile.published,
        approvedForPublish: profile.approvedForPublish,
        skillsCount: profile.skills.length,
        averageSkillScore: avgSkill,
        resumesCount: profile.resumes.length,
        publishedResumes: profile.resumes.filter((r) => r.isPublished).length,
        credentialsCount: profile.credentials.length,
        applicationsCount: applications.length,
        interviewsCount: interviews.length,
        averageInterviewScore: avgInterview,
        roadmap: {
          completed: completedTasks,
          total: roadmapTasks.length,
          percentage: roadmapTasks.length ? Math.round((completedTasks / roadmapTasks.length) * 100) : 0,
        },
        applications: applications.slice(0, 5).map((a) => ({
          id: a.id,
          status: a.status,
          jobTitle: a.job.title,
          company: a.job.employer.companyName,
          updatedAt: a.updatedAt,
        })),
        pipeline,
        skills: profile.skills.map((s) => ({ name: s.name, score: s.radarScore })),
        recentInterviews: interviews.slice(0, 5).map((i) => ({
          id: i.id,
          score: i.score,
          question: i.question,
          createdAt: i.createdAt,
        })),
        notifications,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getEmployerAnalytics = async (req, res, next) => {
  try {
    const employer = await prisma.employer.findUnique({ where: { userId: req.user.id } });
    if (!employer) {
      return res.status(403).json({ success: false, message: 'Employer account not found.' });
    }

    const jobs = await prisma.job.findMany({
      where: { employerId: employer.id },
      include: { applications: true },
    });
    const jobIds = jobs.map((j) => j.id);
    const applications = await prisma.jobApplication.findMany({
      where: { jobId: { in: jobIds } },
      include: { job: { select: { title: true } } },
    });
    const candidates = await prisma.veteranProfile.count({
      where: { published: true, approvedForPublish: true },
    });

    const pipeline = ['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED'].map((status) => ({
      status,
      count: applications.filter((a) => a.status === status).length,
    }));

    const jobStats = jobs.map((job) => ({
      id: job.id,
      title: job.title,
      status: job.status,
      applications: job.applications.length,
      openings: job.openings,
    }));

    // Seeded impact data is deliberately separated from live computed data and
    // labelled as simulated so the dashboard never implies verified outcomes.
    const sampleImpact = {
      connectionsMade: 148,
      trainingCompletions: 63,
      interviews: 31,
      sustainedPlacements: 12,
      isSimulated: true,
      note: 'Illustrative programme-impact figures for the hackathon demo. Not verified placements.',
    };

    res.json({
      success: true,
      analytics: {
        activeJobs: jobs.filter((j) => j.status === 'ACTIVE').length,
        totalJobs: jobs.length,
        totalApplications: applications.length,
        consentedCandidates: candidates,
        pipeline,
        jobStats,
        placements: applications.filter((a) => a.status === 'OFFERED').length,
        sampleImpact,
        monthlyApplications: [
          { month: 'Aug', applications: 4, interviews: 1 },
          { month: 'Sep', applications: 9, interviews: 3 },
          { month: 'Oct', applications: 14, interviews: 5 },
          { month: 'Nov', applications: 18, interviews: 6 },
        ].map((item) => ({ ...item, isSimulated: true })),
        note: 'Live counts are computed from demo data. Impact and monthly trend figures are simulated.',
      },
    });
  } catch (err) {
    next(err);
  }
};
