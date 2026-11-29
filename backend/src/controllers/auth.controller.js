import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma.js';
import { JWT_SECRET } from '../middleware/auth.js';
import { registerSchema, loginSchema } from '../validators/auth.js';

export const register = async (req, res, next) => {
  try {
    const validated = registerSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { email: validated.email.toLowerCase() },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const hashedPassword = await bcrypt.hash(validated.password, 10);

    const user = await prisma.user.create({
      data: {
        email: validated.email.toLowerCase(),
        password: hashedPassword,
        name: validated.name,
        role: validated.role,
      },
    });

    if (validated.role === 'VETERAN') {
      const veteranProfile = await prisma.veteranProfile.create({
        data: {
          userId: user.id,
          rank: validated.rank || 'Officer',
          corps: validated.corps || 'Indian Army (General)',
          yearsOfService: 5,
          bio: 'Military veteran preparing for civilian career transition.',
        },
      });

      // Initialize family consent default to all false
      await prisma.familyConsent.create({
        data: {
          veteranProfileId: veteranProfile.id,
          shareHousingRelocation: false,
          shareJobProgress: false,
          shareInterviewProgress: false,
          shareCareerTransition: false,
        },
      });
    } else if (validated.role === 'EMPLOYER') {
      await prisma.employer.create({
        data: {
          userId: user.id,
          companyName: validated.companyName || `${validated.name}'s Organization`,
          industry: 'Corporate & Logistics',
          location: 'Pune / Mumbai',
          description: 'Committed to hiring and mentoring veterans.',
        },
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const validated = loginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email: validated.email.toLowerCase() },
      include: {
        veteranProfile: true,
        employer: true,
      },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await bcrypt.compare(validated.password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        veteranProfileId: user.veteranProfile?.id,
        employerId: user.employer?.id,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        veteranProfile: {
          include: {
            skills: true,
            credentials: true,
            familyConsent: true,
            resumes: {
              where: { isPublished: true },
            },
          },
        },
        employer: true,
      },
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// Feature: Load Sample Veteran Profile (Major Arjun Singh)
export const loadSampleProfile = async (req, res, next) => {
  try {
    const targetEmail = req.body?.role === 'EMPLOYER' ? 'recruiter@tatagroup.demo' : 'arjun@arambh.demo';

    let user = await prisma.user.findUnique({
      where: { email: targetEmail },
      include: {
        veteranProfile: {
          include: {
            skills: true,
            resumes: true,
            credentials: true,
            familyConsent: true,
          },
        },
        employer: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Demo profile not found. Please ensure database seed was executed.',
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: `Loaded sample ${user.role.toLowerCase()} profile: ${user.name}`,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        veteranProfile: user.veteranProfile,
        employer: user.employer,
      },
    });
  } catch (err) {
    next(err);
  }
};

// JWT logout is client-side token disposal. The endpoint exists so clients can
// perform a consistent sign-out flow and future token revocation can live here.
export const logout = async (req, res) => {
  res.json({
    success: true,
    message: 'Signed out. Remove the token from your browser to complete logout.',
  });
};

export const getDemoAccounts = async (req, res) => {
  res.json({
    success: true,
    accounts: [
      {
        role: 'VETERAN',
        label: 'Major Arjun Singh (Retd.) — demo veteran',
        email: 'arjun@arambh.demo',
        note: 'Use the “Load Sample Veteran Profile” button for one-click access.',
      },
      {
        role: 'EMPLOYER',
        label: 'Tata Group demo recruiter',
        email: 'recruiter@tatagroup.demo',
        note: 'Use the employer demo switch on the login page.',
      },
      {
        role: 'ADMIN',
        label: 'Arambh demo administrator',
        email: 'admin@arambh.demo',
        note: 'Seeded admin account for local demo only.',
      },
    ],
    password: 'Demo1234!',
    isSimulated: true,
    warning: 'Demo accounts contain fictional data only. Never enter real military, classified or personal information.',
  });
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) {
      return res.status(400).json({ success: false, message: 'Your current password is incorrect.' });
    }
    const same = await bcrypt.compare(newPassword, user.password);
    if (same) {
      return res.status(400).json({ success: false, message: 'Choose a password different from your current one.' });
    }
    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({ where: { id: user.id }, data: { password: hashed } });
    res.json({ success: true, message: 'Password updated. Existing JWT sessions remain valid until they expire.' });
  } catch (err) {
    next(err);
  }
};
