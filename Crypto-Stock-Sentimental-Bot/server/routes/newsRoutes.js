import express from 'express';
import { getNews, getTrendingNews } from '../controllers/newsController.js';

const router = express.Router();

router.get('/', getNews);
router.get('/trending', getTrendingNews);

export default router;