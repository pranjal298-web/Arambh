import prisma from '../utils/prisma.js';
import {
  RELOCATION_GUIDES,
  SPOUSE_OPPORTUNITIES,
  STARTUP_RESOURCES,
  getCityGuide,
} from '../services/contentService.js';

export const getBuddies = async (req, res, next) => {
  try {
    const city = req.query.city ? String(req.query.city) : '';
    const buddies = await prisma.buddyProfile.findMany({
      where: city ? { city } : {},
      orderBy: { city: 'asc' },
    });
    res.json({
      success: true,
      buddies,
      note: 'All buddy profiles are fictional demo data. No real addresses, live locations or private contact details are shown.',
    });
  } catch (err) {
    next(err);
  }
};

export const getResources = async (req, res, next) => {
  try {
    const city = req.query.city ? String(req.query.city) : 'Pune';
    const guide = getCityGuide(city);
    if (!guide) {
      return res.status(404).json({
        success: false,
        message: 'Choose Pune, Bengaluru or Delhi NCR to view relocation resources.',
        cities: Object.keys(RELOCATION_GUIDES),
      });
    }
    res.json({
      success: true,
      guide,
      cities: Object.keys(RELOCATION_GUIDES),
      note: 'Demo relocation guidance only. Verify rent, schools and commute details independently.',
    });
  } catch (err) {
    next(err);
  }
};

export const getCourses = async (req, res, next) => {
  try {
    const { category = '', search = '', free } = req.query;
    const courses = await prisma.course.findMany({
      where: {
        AND: [
          category ? { category: String(category) } : {},
          search
            ? {
                OR: [
                  { title: { contains: String(search) } },
                  { provider: { contains: String(search) } },
                  { category: { contains: String(search) } },
                ],
              }
            : {},
          free === 'true' ? { isFree: true } : {},
        ],
      },
      orderBy: { createdAt: 'asc' },
    });
    res.json({
      success: true,
      courses,
      note: 'Course listings are simulated demo data for Pune Hacks 2026. Enrolment links are not live.',
    });
  } catch (err) {
    next(err);
  }
};

export const getSpouseOpportunities = async (req, res, next) => {
  try {
    const { category = '', search = '' } = req.query;
    const filtered = SPOUSE_OPPORTUNITIES.filter((item) => {
      const matchesCategory = category ? item.category === category : true;
      const haystack = `${item.title} ${item.company} ${item.skills.join(' ')} ${item.workMode}`.toLowerCase();
      const matchesSearch = search ? haystack.includes(String(search).toLowerCase()) : true;
      return matchesCategory && matchesSearch;
    });
    res.json({
      success: true,
      opportunities: filtered,
      categories: ['Remote', 'Flexible', 'Part-time', 'Freelance'],
      note: 'All spouse opportunities are simulated listings, not live vacancies.',
    });
  } catch (err) {
    next(err);
  }
};

export const getStartupResources = async (req, res, next) => {
  try {
    res.json({ success: true, ...STARTUP_RESOURCES });
  } catch (err) {
    next(err);
  }
};

export const getCommunityOverview = async (req, res, next) => {
  try {
    const [buddies, courses] = await Promise.all([
      prisma.buddyProfile.count(),
      prisma.course.count(),
    ]);
    res.json({
      success: true,
      cities: Object.keys(RELOCATION_GUIDES),
      counts: { buddies, courses, spouseOpportunities: SPOUSE_OPPORTUNITIES.length },
      note: 'Community data is fictional and for demonstration only.',
    });
  } catch (err) {
    next(err);
  }
};
