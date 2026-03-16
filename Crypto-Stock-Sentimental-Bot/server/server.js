import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { connectDB } from './config/db.js';
import assetRoutes from './routes/assetRoutes.js';
import sentimentRoutes from './routes/sentimentRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import alertRoutes from './routes/alertRoutes.js';
import trendRoutes from './routes/trendRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();
connectDB();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: process.env.CLIENT_URL, methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
  console.log('New client connected');
  socket.on('disconnect', () => console.log('Client disconnected'));
});

app.set('io', io);

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use('/api/assets', assetRoutes);
app.use('/api/sentiment', sentimentRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/trends', trendRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));