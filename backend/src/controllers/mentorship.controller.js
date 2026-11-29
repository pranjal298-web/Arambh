import prisma from '../utils/prisma.js';

export const getMentors = async (req, res, next) => {
  try {
    const { search = '', industry = '' } = req.query;
    const mentors = await prisma.mentor.findMany({
      where: {
        AND: [
          industry ? { industry: { contains: String(industry) } } : {},
          search
            ? {
                OR: [
                  { name: { contains: String(search) } },
                  { expertise: { contains: String(search) } },
                  { industry: { contains: String(search) } },
                  { professionalRole: { contains: String(search) } },
                ],
              }
            : {},
        ],
      },
      orderBy: { experienceYears: 'desc' },
    });
    res.json({
      success: true,
      mentors,
      note: 'All mentor profiles are fictional demo data created for Pune Hacks 2026.',
    });
  } catch (err) {
    next(err);
  }
};

export const createMentorshipRequest = async (req, res, next) => {
  try {
    const { mentorId, message } = req.body;
    const mentor = await prisma.mentor.findUnique({ where: { id: mentorId } });
    if (!mentor) {
      return res.status(404).json({ success: false, message: 'Mentor not found.' });
    }

    const existing = await prisma.mentorshipRequest.findFirst({
      where: { userId: req.user.id, mentorName: mentor.name, status: 'PENDING' },
    });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'You already have a pending request with this mentor.',
      });
    }

    const request = await prisma.mentorshipRequest.create({
      data: {
        userId: req.user.id,
        mentorName: mentor.name,
        mentorRole: mentor.professionalRole,
        mentorIndustry: mentor.industry,
        message,
        status: 'PENDING',
      },
    });

    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Mentorship request sent',
        message: `Your request to ${mentor.name} was recorded. This is a demo request — no real message is delivered.`,
        type: 'INFO',
      },
    });

    res.status(201).json({
      success: true,
      message: 'Mentorship request submitted (demo). This simulated request is stored in your account.',
      request,
      isSimulated: true,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyMentorshipRequests = async (req, res, next) => {
  try {
    const requests = await prisma.mentorshipRequest.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, requests });
  } catch (err) {
    next(err);
  }
};
