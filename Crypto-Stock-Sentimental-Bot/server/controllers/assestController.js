import Asset from '../models/Asset.js';

export const getAssets = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ symbol: 1 });
    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssetBySymbol = async (req, res) => {
  try {
    const asset = await Asset.findOne({ symbol: req.params.symbol.toUpperCase() });
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    res.json(asset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};