import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  asset: { type: String, required: true },
  type: { type: String, enum: ['bullish', 'bearish', 'hype'], required: true },
  message: { type: String, required: true },
  severity: { type: String, enum: ['info', 'warning', 'danger'], default: 'info' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Alert', alertSchema);