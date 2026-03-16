import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  asset: { type: String, required: true },
  sentiment: { type: Number, required: true },
  price: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

historySchema.index({ asset: 1, timestamp: -1 });

export default mongoose.model('SentimentHistory', historySchema);