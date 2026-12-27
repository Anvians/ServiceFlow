import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { ApiError } from '../utils/ApiError.js';

export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

// Translate library errors into client-safe responses.
const describe = (err) => {
  if (err instanceof ZodError) {
    const errors = err.issues.map((i) => ({
      field: i.path.join('.'),
      message: i.message,
    }));
    return { status: 400, message: 'Invalid input', errors };
  }
  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return { status: 400, message: 'Invalid input', errors };
  }
  if (err instanceof mongoose.Error.CastError)
    return { status: 400, message: `Invalid ${err.path}` };
  if (err.code === 11000) return { status: 409, message: 'This record already exists' };

  // Body parser errors quote parts of the request, so replace their text.
  if (err.type === 'entity.parse.failed')
    return { status: 400, message: 'Invalid request body' };

  const status = err.status || err.statusCode || 500;
  return { status, message: status >= 500 ? 'Something went wrong' : err.message };
};

// Express recognises error handlers by their four arguments.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const { status, ...body } = describe(err);
  if (status >= 500) console.error(err);
  res.status(status).json(body);
};
