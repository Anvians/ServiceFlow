import bcrypt from 'bcrypt';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { signToken } from '../utils/token.js';

export const SALT_ROUNDS = 12;
// Compared when the email is unknown, so both failures take similar time.
const DUMMY_HASH = bcrypt.hashSync('no-such-user', SALT_ROUNDS);

const session = (user) => ({ token: signToken(user), user: user.toJSON() });

export const registerCustomer = async ({ password, ...details }) => {
  if (await User.exists({ email: details.email }))
    throw new ApiError(409, 'An account with this email already exists');
  const user = await User.create({
    ...details,
    role: 'customer',
    password: await bcrypt.hash(password, SALT_ROUNDS),
  });
  return session(user);
};

export const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  const valid = await bcrypt.compare(password, user?.password ?? DUMMY_HASH);
  if (!user || !valid) throw new ApiError(401, 'Incorrect email or password');
  return session(user);
};
