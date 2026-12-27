import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { z } from 'zod';
import { connectDb } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { SALT_ROUNDS } from '../services/auth.service.js';
import { newPassword, registerSchema } from '../validators/auth.validator.js';

const schema = registerSchema.extend({
  password: newPassword.pipe(z.string().min(12, 'Admin password needs 12 characters')),
});

try {
  const admin = schema.parse({
    name: process.env.ADMIN_NAME,
    email: process.env.ADMIN_EMAIL,
    phone: process.env.ADMIN_PHONE,
    password: process.env.ADMIN_PASSWORD,
  });
  await connectDb(env.MONGODB_URI);
  await User.init();
  const existing = await User.findOne({ email: admin.email });
  if (existing?.role === 'admin') {
    console.log('Admin already exists. Nothing changed.');
  } else if (existing) {
    // Never silently promote an account that someone else may have registered.
    throw new Error('A customer account already uses ADMIN_EMAIL. Use another email.');
  } else {
    const password = await bcrypt.hash(admin.password, SALT_ROUNDS);
    await User.create({ ...admin, password, role: 'admin' });
    console.log('Admin created');
  }
} catch (error) {
  const reason = error instanceof z.ZodError ? z.prettifyError(error) : error.message;
  console.error(`Admin seed failed: ${reason}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
