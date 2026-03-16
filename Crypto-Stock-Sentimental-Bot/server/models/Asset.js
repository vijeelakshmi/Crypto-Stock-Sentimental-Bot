import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['crypto', 'stock'], required: true },
  price: { type: Number, default: 0 },
  change24h: { type: Number, default: 0 },
  sentimentScore: { type: Number, min: 0, max: 100, default: 50 },
  sentimentLabel: { type: String, enum: ['fear', 'neutral', 'greed'], default: 'neutral' },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Asset', assetSchema);