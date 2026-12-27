import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { env } from '../config/env.js';
import { starterServices } from '../data/services.js';
import { Service } from '../models/Service.js';

try {
  await connectDb(env.MONGODB_URI);
  await Service.init(); // make sure unique indexes exist first
  // $setOnInsert: running this again never overwrites edited services.
  const result = await Service.bulkWrite(
    starterServices.map((s) => ({
      updateOne: { filter: { slug: s.slug }, update: { $setOnInsert: s }, upsert: true },
    })),
  );
  console.log(`Added ${result.upsertedCount} services`);
} catch (error) {
  console.error(`Seed failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
