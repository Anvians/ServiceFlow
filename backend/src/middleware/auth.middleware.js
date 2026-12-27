import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyToken } from '../utils/token.js';

export const requireAuth = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new ApiError(401, 'Please log in');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, 'Your session has expired. Please log in again');
  }
  // Read the user each time, so deletion or a role change applies immediately.
  const user = await User.findById(payload.sub);
  if (!user) throw new ApiError(401, 'Please log in');
  req.user = user;
  next();
};

// Use after requireAuth.
export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user?.role))
      return next(new ApiError(403, 'You do not have access to this'));
    next();
  };
