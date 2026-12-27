import * as auth from '../services/auth.service.js';
import { loginSchema, registerSchema } from '../validators/auth.validator.js';

export const register = async (req, res) => {
  res.status(201).json(await auth.registerCustomer(registerSchema.parse(req.body)));
};

export const login = async (req, res) => {
  res.json(await auth.login(loginSchema.parse(req.body)));
};

export const me = (req, res) => {
  res.json({ user: req.user.toJSON() });
};
