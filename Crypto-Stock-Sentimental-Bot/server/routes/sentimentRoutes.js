import express from 'express';
import { getOverview, getHistory } from '../controllers/sentimentController.js';

const router = express.Router();

router.get('/overview', getOverview);
router.get('/history/:symbol', getHistory);

export default router;