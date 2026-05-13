import { Router } from 'express';
import { handleChat, getWorkoutSuggestions } from '../controllers/aiController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/chat', authenticateToken as any, handleChat);
router.post('/workout-plan', authenticateToken as any, getWorkoutSuggestions);

export default router;
