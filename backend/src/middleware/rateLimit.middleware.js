import { rateLimit } from 'express-rate-limit';

// Counts failed attempts only. Stored in memory, so it resets on restart.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many attempts. Try again in 15 minutes' },
});

// Counts every signup, successful or not, to slow down automated accounts.
export const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many accounts created. Try again later' },
});
