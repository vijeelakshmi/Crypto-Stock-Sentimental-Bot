import News from '../models/News.js';

export const getNews = async (req, res) => {
  try {
    const { type, time, keyword } = req.query;
    let query = {};

    if (time) {
      const now = new Date();
      if (time === '24h') now.setHours(now.getHours() - 24);
      else if (time === '7d') now.setDate(now.getDate() - 7);
      else if (time === '30d') now.setDate(now.getDate() - 30);
      query.publishedAt = { $gte: now };
    }

    if (keyword) {
      query.keywords = keyword;
    }

    const news = await News.find(query).sort({ publishedAt: -1 }).limit(50);
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrendingNews = async (req, res) => {
  try {
    const news = await News.find().sort({ publishedAt: -1 }).limit(10);
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};