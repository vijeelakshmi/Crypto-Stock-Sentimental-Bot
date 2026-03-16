import express from 'express';
import { getKeywordTrends, getHeatmap } from '../controllers/trendController.js';

const router = express.Router();

router.get('/keywords', getKeywordTrends);
router.get('/heatmap', getHeatmap);

export default router;