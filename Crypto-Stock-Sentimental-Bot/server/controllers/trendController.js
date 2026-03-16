import KeywordTrend from '../models/KeywordTrend.js';
import Asset from '../models/Asset.js';

export const getKeywordTrends = async (req, res) => {
  try {
    const trends = await KeywordTrend.find().sort({ date: -1 }).limit(10);
    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHeatmap = async (req, res) => {
  try {
    const assets = await Asset.find().select('symbol name change24h sentimentLabel');
    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};