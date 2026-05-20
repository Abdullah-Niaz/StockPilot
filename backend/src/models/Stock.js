import mongoose from 'mongoose';

const stockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true, uppercase: true, trim: true },
  companyName: { type: String, required: true },
  sector: { type: String, default: 'Technology' },
  currentPrice: { type: Number, required: true, min: 0 },
  previousClose: { type: Number, required: true, min: 0 },
  logo: { type: String, default: '' }
}, { timestamps: true });

stockSchema.virtual('change').get(function() {
  return +(this.currentPrice - this.previousClose).toFixed(2);
});

stockSchema.virtual('changePercent').get(function() {
  if (!this.previousClose) return 0;
  return +(((this.currentPrice - this.previousClose) / this.previousClose) * 100).toFixed(2);
});

stockSchema.set('toJSON', { virtuals: true });
stockSchema.set('toObject', { virtuals: true });

export default mongoose.model('Stock', stockSchema);
