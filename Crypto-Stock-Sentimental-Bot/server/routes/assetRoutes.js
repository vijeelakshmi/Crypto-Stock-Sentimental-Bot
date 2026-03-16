import express from 'express';
import { getAssets, getAssetBySymbol } from '../controllers/assestController.js';

const router = express.Router();

router.get('/', getAssets);
router.get('/:symbol', getAssetBySymbol);

export default router;