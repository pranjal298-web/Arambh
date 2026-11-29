import { z } from 'zod';

const trimmed = (min, max, label) =>
  z
    .string({ required_error: `${label} is required.` })
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} must be under ${max} characters.`);

export const updateProfileSchema = z.object({
  rank: z.string().trim().max(60).optional(),
  corps: z.string().trim().max(120).optional(),
  yearsOfService: z.coerce.number().int().min(0).max(50).optional(),
  bio: z.string().max(2500).optional(),
  linkedInHeadline: z.string().max(300).optional(),
  linkedinAbout: z.string().max(4000).optional(),
  targetRoles: z.string().max(500).optional(),
  location: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(30).optional(),
  avatar: z.string().trim().max(500).optional(),
});

export const publishProfileSchema = z.object({
  confirmedApproval: z.literal(true, {
    errorMap: () => ({ message: 'You must confirm that you reviewed and approved your profile.' }),
  }),
});

export const sanitizeSchema = z.object({
  text: trimmed(1, 10000, 'Text'),
});

export const linkedInSchema = z.object({
  name: z.string().trim().max(120).optional(),
  rank: z.string().trim().max(60).optional(),
  corps: z.string().trim().max(120).optional(),
  yearsOfService: z.coerce.number().int().min(0).max(50).optional(),
  targetRole: z.string().trim().max(120).optional(),
});

export const resumeSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  summary: z.string().max(4000).optional().default(''),
  experience: z.union([z.array(z.any()), z.string()]).optional(),
  education: z.union([z.array(z.any()), z.string()]).optional(),
  skills: z.union([z.array(z.any()), z.string()]).optional(),
  certifications: z.union([z.array(z.any()), z.string()]).optional(),
  isPublished: z.boolean().optional(),
  userApproved: z.boolean().optional(),
});

export const resumeGenerateSchema = z.object({
  rank: z.string().trim().max(60).optional(),
  corps: z.string().trim().max(120).optional(),
  yearsOfService: z.coerce.number().int().min(0).max(50).optional(),
  targetRole: z.string().trim().max(120).optional(),
  experience: z.string().max(6000).optional(),
});

export const skillSchema = z.object({
  name: trimmed(2, 80, 'Skill name'),
  category: z.string().trim().max(60).optional().default('OPERATIONAL'),
  militaryEquivalent: z.string().trim().max(250).optional().default(''),
  proficiency: z.coerce.number().int().min(0).max(100).optional().default(80),
  radarScore: z.coerce.number().int().min(0).max(100).optional().default(80),
});

export const skillUpdateSchema = skillSchema.partial();

export const credentialSchema = z.object({
  title: trimmed(2, 160, 'Credential title'),
  issuer: trimmed(2, 160, 'Issuing organization'),
  issueDate: z.string().trim().min(4).max(30),
  expiryDate: z.string().trim().max(30).optional().nullable(),
});

export const starSchema = z.object({
  title: z.string().trim().max(160).optional(),
  situation: trimmed(20, 2500, 'Situation'),
  task: trimmed(20, 2500, 'Task'),
  action: trimmed(20, 2500, 'Action'),
  result: trimmed(20, 2500, 'Result'),
});

export const interviewSchema = z.object({
  question: trimmed(5, 500, 'Question'),
  userAnswer: trimmed(20, 5000, 'Answer'),
});

export const quizSubmitSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1),
        selectedOption: z.string().min(1),
      })
    )
    .min(1, 'Answer at least one question.')
    .max(20),
});

export const roadmapTaskSchema = z.object({
  phase: z.enum(['DAY_30', 'DAY_60', 'DAY_90']).default('DAY_30'),
  title: trimmed(3, 160, 'Task title'),
  description: z.string().trim().max(600).optional().default(''),
  category: z.enum(['PROFILE', 'UPSKILLING', 'NETWORKING', 'APPLICATION']).default('PROFILE'),
  targetDate: z.string().trim().max(30).optional().nullable(),
});

export const roadmapUpdateSchema = z.object({
  completed: z.boolean().optional(),
  targetDate: z.string().trim().max(30).optional().nullable(),
  targetTransitionDate: z.string().trim().max(30).optional().nullable(),
});

export const certificationRoiSchema = z.object({
  certificationCost: z.coerce.number().min(0).max(10000000),
  currentSalary: z.coerce.number().min(0).max(100000000),
  expectedIncreasePct: z.coerce.number().min(0).max(200),
  completionWeeks: z.coerce.number().min(0).max(520).optional().default(12),
});

export const salaryEquivalencySchema = z.object({
  previousBasePay: z.coerce.number().min(0).max(100000000),
  csdBenefits: z.coerce.number().min(0).max(10000000).optional().default(0),
  housingBenefits: z.coerce.number().min(0).max(10000000).optional().default(0),
  medicalBenefits: z.coerce.number().min(0).max(10000000).optional().default(0),
  pensionRelatedIncome: z.coerce.number().min(0).max(10000000).optional().default(0),
  taxAdvantageFactor: z.coerce.number().min(1).max(1.5).optional().default(1.15),
});

export const mentorshipRequestSchema = z.object({
  mentorId: z.string().trim().min(1),
  message: trimmed(20, 1500, 'Message'),
});

export const consentSchema = z.object({
  shareHousingRelocation: z.boolean().optional(),
  shareJobProgress: z.boolean().optional(),
  shareInterviewProgress: z.boolean().optional(),
  shareCareerTransition: z.boolean().optional(),
  spouseName: z.string().trim().max(120).optional().nullable(),
  spouseEmail: z.string().trim().email('Enter a valid email.').max(160).optional().nullable().or(z.literal('')),
  notes: z.string().trim().max(500).optional().nullable(),
});

export const jobSchema = z.object({
  title: trimmed(3, 160, 'Job title'),
  description: trimmed(20, 5000, 'Description'),
  location: trimmed(2, 160, 'Location'),
  jobType: z.enum(['FULL_TIME', 'APPRENTICESHIP', 'REMOTE', 'HYBRID']),
  salaryRange: z.string().trim().max(120).optional().default('Not disclosed'),
  requiredSkills: z.string().trim().max(1000),
  militaryCorpsMapping: z.string().trim().max(500).optional().default(''),
  openings: z.coerce.number().int().min(1).max(500).optional().default(1),
  status: z.enum(['ACTIVE', 'PAUSED', 'CLOSED']).optional().default('ACTIVE'),
});

export const jobUpdateSchema = jobSchema.partial();

export const translateJdSchema = z.object({
  jobDescription: trimmed(30, 10000, 'Job description'),
});

export const applicationSchema = z.object({
  jobId: z.string().trim().min(1),
  coverNote: z.string().trim().max(1500).optional().default(''),
});

export const applicationStatusSchema = z.object({
  status: z.enum(['APPLIED', 'REVIEWING', 'INTERVIEW', 'OFFERED', 'REJECTED']),
});

export const candidateQuerySchema = z.object({
  search: z.string().trim().max(120).optional().default(''),
  skill: z.string().trim().max(80).optional().default(''),
});

export const loadDemoSchema = z.object({
  role: z.enum(['VETERAN', 'EMPLOYER']).optional().default('VETERAN'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters.')
    .max(128)
    .regex(/[A-Za-z]/, 'New password must include a letter.')
    .regex(/\d/, 'New password must include a number.'),
});
