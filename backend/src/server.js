import app from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDb(env.MONGODB_URI);
  console.log('Database connected');
} catch (error) {
  // Print the reason only; the connection string contains a password.
  console.error(`Could not connect to MongoDB: ${error.message}`);
  process.exit(1);
}

app.listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${env.PORT}`);
});
