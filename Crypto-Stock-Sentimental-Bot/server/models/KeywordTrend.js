import mongoose from 'mongoose';

const keywordTrendSchema = new mongoose.Schema({
  keyword: { type: String, required: true },
  mentions: { type: Number, default: 0 },
  sentiment: { type: Number, default: 0 },
  date: { type: Date, default: Date.now }
});

keywordTrendSchema.index({ date: -1 });

export default mongoose.model('KeywordTrend', keywordTrendSchema);