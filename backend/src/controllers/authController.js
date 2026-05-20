import User from '../models/User.js';
import { generateToken } from '../utils/token.js';

const safeUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create({ name, email, password });
  res.status(201).json({ user: safeUser(user), token: generateToken(user._id) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ user: safeUser(user), token: generateToken(user._id) });
};

export const me = async (req, res) => res.json({ user: req.user });
