import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

import authRoutes from './routes/authRoutes';
import aiRoutes from './routes/aiRoutes';
import workflowRoutes from './routes/workflowRoutes';
import analyticsRoutes from './routes/analyticsRoutes';
import workoutRoutes from './routes/workoutRoutes';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Basic Route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'FitFlow AI Backend is running' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/workflows', workflowRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/workouts', workoutRoutes);

export default app;
