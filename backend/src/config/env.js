import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  // A trailing slash would silently break CORS, so remove it.
  CLIENT_URL: z
    .url()
    .default('http://localhost:5173')
    .transform((url) => url.replace(/\/+$/, '')),
  MONGODB_URI: z
    .string({ error: 'MONGODB_URI is required. Add it to backend/.env' })
    .regex(/^mongodb(\+srv)?:\/\//, 'MONGODB_URI must start with mongodb://'),
  JWT_SECRET: z
    .string({ error: 'JWT_SECRET is required. Add it to backend/.env' })
    .min(32, 'JWT_SECRET must be at least 32 characters'),
  JWT_EXPIRES_IN: z
    .string()
    .regex(/^\d+[smhd]$/)
    .default('1d'),
});

// Fail at startup, not halfway through a request.
export const env = schema.parse(process.env);
