import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long.')
    .max(128, 'Password must be under 128 characters.')
    .regex(/[A-Za-z]/, 'Password must include a letter.')
    .regex(/\d/, 'Password must include a number.'),
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(120),
  role: z.enum(['VETERAN', 'EMPLOYER']).default('VETERAN'),
  companyName: z.string().trim().max(160).optional(),
  rank: z.string().trim().max(60).optional(),
  corps: z.string().trim().max(120).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});
