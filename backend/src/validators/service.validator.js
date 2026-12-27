import { z } from 'zod';

export const listServicesSchema = z.object({
  page: z.coerce.number().int().min(1).max(1000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  category: z.string().trim().max(50).optional(),
  q: z.string().trim().max(50).optional(),
});
