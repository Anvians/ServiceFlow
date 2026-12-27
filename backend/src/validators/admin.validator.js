import { z } from 'zod';
import { BOOKING_STATUSES } from '../models/Booking.js';
import { pageSchema } from './booking.validator.js';

const search = z.string().trim().max(50).optional();

export const bookingQuerySchema = pageSchema.extend({
  status: z.enum(BOOKING_STATUSES).optional(),
  q: search,
});

export const customerQuerySchema = pageSchema.extend({ q: search });

export const statusSchema = z.object({
  status: z.enum(['confirmed', 'rejected', 'completed', 'cancelled']),
});

export const serviceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3)
    .max(100)
    .regex(/[a-z0-9]/i, 'Use letters or numbers in the name'),
  description: z.string().trim().min(10).max(1000),
  price: z.number().min(0).max(1_000_000),
  duration: z.number().int().min(15).max(1440),
  category: z.string().trim().min(2).max(50),
  includes: z.array(z.string().trim().min(1).max(100)).max(20).default([]),
  image: z
    .union([z.literal(''), z.url({ protocol: /^https?$/ })], 'Enter a web image address')
    .default(''),
  isActive: z.boolean().default(true),
});
