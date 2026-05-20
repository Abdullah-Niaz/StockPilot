import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Stock from '../models/Stock.js';
import User from '../models/User.js';

dotenv.config();
await connectDB();

await Stock.deleteMany();
await User.deleteMany();

await User.create({ name: 'Admin User', email: 'admin@stockpilot.dev', password: 'admin123', role: 'admin' });
await Stock.insertMany([
  { symbol: 'AAPL', companyName: 'Apple Inc.', sector: 'Technology', currentPrice: 213.48, previousClose: 209.91 },
  { symbol: 'MSFT', companyName: 'Microsoft Corp.', sector: 'Technology', currentPrice: 427.19, previousClose: 431.21 },
  { symbol: 'TSLA', companyName: 'Tesla Inc.', sector: 'Automotive', currentPrice: 184.82, previousClose: 178.22 },
  { symbol: 'AMZN', companyName: 'Amazon.com Inc.', sector: 'Consumer', currentPrice: 188.99, previousClose: 186.4 },
  { symbol: 'NVDA', companyName: 'NVIDIA Corp.', sector: 'Technology', currentPrice: 1024.71, previousClose: 1008.29 },
  { symbol: 'GOOGL', companyName: 'Alphabet Inc.', sector: 'Technology', currentPrice: 176.06, previousClose: 173.55 }
]);

console.log('Seed complete. Admin: admin@stockpilot.dev / admin123');
process.exit();
