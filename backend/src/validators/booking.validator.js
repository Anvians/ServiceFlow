import { z } from 'zod';
import { rules } from '../config/booking.js';
import { PHONE_PATTERN } from '../models/User.js';

// customer, price and status are not accepted from the client: unknown keys are stripped.
export const createBookingSchema = z.object({
  serviceId: z.string().regex(/^[a-f0-9]{24}$/i, 'Invalid service'),
  preferredDate: z.iso.date('Choose a valid date'),
  preferredTime: z.enum(rules.slots, 'Choose an available time'),
  address: z.string().trim().min(10, 'Enter your full address').max(300),
  phone: z.string().trim().regex(PHONE_PATTERN, 'Enter a valid phone number'),
  notes: z.string().trim().max(500).default(''),
});

export const pageSchema = z.object({
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});
