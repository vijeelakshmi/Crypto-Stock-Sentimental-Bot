import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  source: { type: String, required: true },
  url: { type: String },
  publishedAt: { type: Date, default: Date.now },
  relatedAssets: [{ type: String }],
  sentimentImpact: { type: Number, min: -1, max: 1, default: 0 },
  keywords: [{ type: String }]
});

export default mongoose.model('News', newsSchema);