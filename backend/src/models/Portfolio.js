import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stock: { type: mongoose.Schema.Types.ObjectId, ref: 'Stock', required: true },
  quantity: { type: Number, required: true, min: 1 },
  buyPrice: { type: Number, required: true, min: 0 }
}, { timestamps: true });

portfolioSchema.index({ user: 1, stock: 1 }, { unique: true });

export default mongoose.model('Portfolio', portfolioSchema);
