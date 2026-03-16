import Asset from '../models/Asset.js';
import SentimentHistory from '../models/SentimentHistory.js';

export const getOverview = async (req, res) => {
  try {
    const assets = await Asset.find();
    const fearAssets = assets.filter(a => a.sentimentLabel === 'fear');
    const neutralAssets = assets.filter(a => a.sentimentLabel === 'neutral');
    const greedAssets = assets.filter(a => a.sentimentLabel === 'greed');

    const fear = fearAssets.length ? Math.round(fearAssets.reduce((acc, a) => acc + a.sentimentScore, 0) / fearAssets.length) : 30;
    const neutral = neutralAssets.length ? Math.round(neutralAssets.reduce((acc, a) => acc + a.sentimentScore, 0) / neutralAssets.length) : 50;
    const greed = greedAssets.length ? Math.round(greedAssets.reduce((acc, a) => acc + a.sentimentScore, 0) / greedAssets.length) : 70;

    res.json({ fear, neutral, greed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHistory = async (req, res) => {
  try {
    const { symbol } = req.params;
    const days = req.query.days || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const history = await SentimentHistory.find({
      asset: symbol.toUpperCase(),
      timestamp: { $gte: startDate }
    }).sort({ timestamp: 1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};