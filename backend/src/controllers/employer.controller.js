import prisma from '../utils/prisma.js';
import { reverseTranslateJobDescription } from '../services/aiService.js';

const parseJson = (value, fallback = []) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const getEmployerForUser = async (userId) =>
  prisma.employer.findUnique({ where: { userId } });

const sanitizeCandidate = (profile) => {
  if (!profile) return null;
  const publishedResume = profile.resumes?.find((r) => r.isPublished) || null;
  return {
    id: profile.id,
    name: profile.user?.name || 'Veteran candidate',
    rank: profile.rank,
    corps: profile.corps,
    yearsOfService: profile.yearsOfService,
    location: profile.location,
    targetRoles: profile.targetRoles,
    linkedInHeadline: profile.linkedInHeadline,
    bio: profile.bio,
    avatar: profile.avatar,
    publishedAt: profile.updatedAt,
    skills: (profile.skills || []).map((s) => ({
      name: s.name,
      category: s.category,
      radarScore: s.radarScore,
      militaryEquivalent: s.militaryEquivalent,
    })),
    resume: publishedResume
      ? {
          id: publishedResume.id,
          title: publishedResume.title,
          summary: publishedResume.summary,
          experience: parseJson(publishedResume.experienceJson),
          education: parseJson(publishedResume.educationJson),
          skills: parseJson(publishedResume.skillsJson),
          certifications: parseJson(publishedResume.certificationsJson),
          updatedAt: publishedResume.updatedAt,
        }
      : null,
    contactPolicy: 'Contact details are intentionally hidden. Use the application pipeline to engage.',
  };
};

const candidateInclude = {
  user: { select: { name: true } },
  skills: true,
  resumes: { where: { isPublished: true, userApproved: true } },
};

export const getEmployers = async (req, res, next) => {
  try {
    const employers = await prisma.employer.findMany({
      include: {
        jobs: {
          where: { status: 'ACTIVE' },
          select: { id: true, title: true, location: true, jobType: true },
          take: 3,
        },
        _count: { select: { jobs: true } },
      },
      orderBy: { companyName: 'asc' },
    });
    res.json({
      success: true,
      employers,
      note: 'Employer profiles and job listings are simulated demo data. They do not represent verified partnerships or live vacancies.',
    });
  } catch (err) {
    next(err);
  }
};

export const getJobs = async (req, res, next) => {
  try {
    const { search = '', location = '', jobType = '', includeClosed = 'false' } = req.query;
    const jobs = await prisma.job.findMany({
      where: {
        AND: [
          includeClosed === 'true' ? {} : { status: 'ACTIVE' },
          search
            ? {
                OR: [
                  { title: { contains: String(search) } },
                  { description: { contains: String(search) } },
                  { requiredSkills: { contains: String(search) } },
                  { militaryCorpsMapping: { contains: String(search) } },
                ],
              }
            : {},
          location ? { location: { contains: String(location) } } : {},
          jobType ? { jobType: String(jobType) } : {},
        ],
      },
      include: {
        employer: { select: { id: true, companyName: true, industry: true, isVeteranFriendly: true, isDemo: true } },
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, jobs });
  } catch (err) {
    next(err);
  }
};

export const getMyJobs = async (req, res, next) => {
  try {
    const employer = await getEmployerForUser(req.user.id);
    if (!employer) {
      return res.status(403).json({ success: false, message: 'Employer account not found.' });
    }
    const jobs = await prisma.job.findMany({
      where: { employerId: employer.id },
      include: {
        _count: { select: { applications: true } },
        applications: { select: { status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, employer, jobs });
  } catch (err) {
    next(err);
  }
};

export const createJob = async (req, res, next) => {
  try {
    const employer = await getEmployerForUser(req.user.id);
    if (!employer) {
      return res.status(403).json({ success: false, message: 'Only employer accounts can post jobs.' });
    }
    const { title, description, location, jobType, salaryRange, requiredSkills, militaryCorpsMapping, openings, status } = req.body;
    const job = await prisma.job.create({
      data: {
        employerId: employer.id,
        title,
        description,
        location,
        jobType,
        salaryRange: salaryRange || 'Not disclosed',
        requiredSkills,
        militaryCorpsMapping: militaryCorpsMapping || '',
        openings: openings ?? 1,
        status: status || 'ACTIVE',
        isDemo: true,
      },
    });
    res.status(201).json({
      success: true,
      message: 'Job posted as a demo listing.',
      job,
    });
  } catch (err) {
    next(err);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const employer = await getEmployerForUser(req.user.id);
    const job = await prisma.job.findUnique({ where: { id: req.params.id } });
    if (!employer || !job || job.employerId !== employer.id) {
      return res.status(404).json({ success: false, message: 'Job not found or access denied.' });
    }
    const updated = await prisma.job.update({ where: { id: job.id }, data: req.body });
    res.json({ success: true, message: 'Job updated.', job: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const employer = await getEmployerForUser(req.user.id);
    const job = await prisma.job.findUnique({ where: { id: req.params.id } });
    if (!employer || !job || job.employerId !== employer.id) {
      return res.status(404).json({ success: false, message: 'Job not found or access denied.' });
    }
    await prisma.job.delete({ where: { id: job.id } });
    res.json({ success: true, message: 'Job posting deleted.' });
  } catch (err) {
    next(err);
  }
};

export const translateJobDescription = async (req, res, next) => {
  try {
    const result = reverseTranslateJobDescription(req.body.jobDescription);
    const publishedCandidates = await prisma.veteranProfile.count({
      where: { published: true, approvedForPublish: true },
    });
    res.json({
      success: true,
      ...result,
      consentedCandidatePool: publishedCandidates,
      candidatePoolNote:
        'Only veterans who explicitly approved and published their profiles are counted. Rank and corps are never used as automatic qualification proxies.',
    });
  } catch (err) {
    next(err);
  }
};

export const getCandidates = async (req, res, next) => {
  try {
    const { search = '', skill = '' } = req.query;
    const profiles = await prisma.veteranProfile.findMany({
      where: {
        published: true,
        approvedForPublish: true,
        AND: [
          search
            ? {
                OR: [
                  { user: { name: { contains: String(search) } } },
                  { targetRoles: { contains: String(search) } },
                  { bio: { contains: String(search) } },
                  { corps: { contains: String(search) } },
                ],
              }
            : {},
          skill
            ? {
                skills: {
                  some: {
                    OR: [
                      { name: { contains: String(skill) } },
                      { category: { contains: String(skill) } },
                    ],
                  },
                },
              }
            : {},
        ],
      },
      include: candidateInclude,
      orderBy: { updatedAt: 'desc' },
    });

    res.json({
      success: true,
      candidates: profiles.map(sanitizeCandidate),
      note: 'Only consented, published veteran profiles are shown. Contact details are hidden.',
    });
  } catch (err) {
    next(err);
  }
};

export const getCandidateById = async (req, res, next) => {
  try {
    const profile = await prisma.veteranProfile.findFirst({
      where: { id: req.params.id, published: true, approvedForPublish: true },
      include: candidateInclude,
    });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Candidate profile not found or the veteran has not consented to share it.',
      });
    }
    res.json({ success: true, candidate: sanitizeCandidate(profile) });
  } catch (err) {
    next(err);
  }
};

export const createApplication = async (req, res, next) => {
  try {
    const { jobId, coverNote } = req.body;
    const profile = await prisma.veteranProfile.findUnique({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Veteran profile not found.' });
    }
    if (!profile.published || !profile.approvedForPublish) {
      return res.status(403).json({
        success: false,
        message: 'Publish and approve your profile before applying so the employer can review your background.',
      });
    }
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      include: { employer: { select: { companyName: true } } },
    });
    if (!job || job.status !== 'ACTIVE') {
      return res.status(404).json({ success: false, message: 'This job is not open for applications.' });
    }
    const existing = await prisma.jobApplication.findUnique({
      where: { userId_jobId: { userId: req.user.id, jobId } },
    });
    if (existing) {
      return res.status(409).json({ success: false, message: 'You have already applied to this role.' });
    }
    const application = await prisma.jobApplication.create({
      data: { userId: req.user.id, jobId, coverNote: coverNote || '' },
      include: { job: { select: { title: true } } },
    });
    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Application recorded',
        message: `Your demo application for ${job.title} at ${job.employer.companyName} was saved.`,
        type: 'APPLICATION',
      },
    });
    res.status(201).json({
      success: true,
      message: 'Application submitted (demo). The employer pipeline has been updated.',
      application,
      isSimulated: true,
    });
  } catch (err) {
    next(err);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    if (req.user.role === 'EMPLOYER') {
      const employer = await getEmployerForUser(req.user.id);
      if (!employer) return res.status(403).json({ success: false, message: 'Employer account not found.' });
      const applications = await prisma.jobApplication.findMany({
        where: { job: { employerId: employer.id } },
        include: {
          job: { select: { id: true, title: true, location: true, status: true } },
          user: {
            select: {
              name: true,
              veteranProfile: {
                select: {
                  id: true,
                  rank: true,
                  corps: true,
                  yearsOfService: true,
                  location: true,
                  linkedInHeadline: true,
                  published: true,
                  approvedForPublish: true,
                  avatar: true,
                  skills: { select: { name: true, radarScore: true } },
                },
              },
            },
          },
        },
        orderBy: { updatedAt: 'desc' },
      });
      const safeApplications = applications.map((a) => ({
        id: a.id,
        status: a.status,
        coverNote: a.coverNote,
        appliedAt: a.appliedAt,
        updatedAt: a.updatedAt,
        job: a.job,
        candidate:
          a.user.veteranProfile?.published && a.user.veteranProfile?.approvedForPublish
            ? {
                name: a.user.name,
                profileId: a.user.veteranProfile.id,
                rank: a.user.veteranProfile.rank,
                corps: a.user.veteranProfile.corps,
                yearsOfService: a.user.veteranProfile.yearsOfService,
                location: a.user.veteranProfile.location,
                headline: a.user.veteranProfile.linkedInHeadline,
                avatar: a.user.veteranProfile.avatar,
                skills: a.user.veteranProfile.skills,
              }
            : { name: 'Profile not shared', profileId: null },
      }));
      return res.json({ success: true, applications: safeApplications });
    }

    const applications = await prisma.jobApplication.findMany({
      where: { userId: req.user.id },
      include: {
        job: {
          include: {
            employer: { select: { id: true, companyName: true, industry: true, isDemo: true } },
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
    res.json({ success: true, applications });
  } catch (err) {
    next(err);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const employer = await getEmployerForUser(req.user.id);
    const application = await prisma.jobApplication.findUnique({
      where: { id: req.params.id },
      include: { job: { select: { employerId: true, title: true } } },
    });
    if (!employer || !application || application.job.employerId !== employer.id) {
      return res.status(404).json({ success: false, message: 'Application not found or access denied.' });
    }
    const updated = await prisma.jobApplication.update({
      where: { id: application.id },
      data: { status: req.body.status },
    });
    await prisma.notification.create({
      data: {
        userId: application.userId,
        title: 'Application status updated',
        message: `Your application for ${application.job.title} is now ${req.body.status.replaceAll('_', ' ').toLowerCase()} (demo pipeline update).`,
        type: 'APPLICATION',
      },
    });
    res.json({ success: true, message: 'Application status updated.', application: updated });
  } catch (err) {
    next(err);
  }
};

export const getCandidateMatchCount = async (req, res, next) => {
  try {
    const count = await prisma.veteranProfile.count({
      where: { published: true, approvedForPublish: true },
    });
    res.json({ success: true, count });
  } catch (err) {
    next(err);
  }
};
