import { z } from 'zod';
import { PHONE_PATTERN } from '../models/User.js';

const email = z.string().trim().toLowerCase().max(254).pipe(z.email());

// bcrypt ignores everything after 72 bytes, so reject longer passwords.
export const newPassword = z
  .string()
  .min(8, 'Use at least 8 characters')
  .refine((v) => Buffer.byteLength(v) <= 72, 'Password is too long');

// Unknown keys such as "role" are stripped, so nobody can register as admin.
export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email,
  phone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
  password: newPassword,
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(200),
});
