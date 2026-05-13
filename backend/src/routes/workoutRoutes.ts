import { Router } from 'express';
import { logWorkout, getWorkouts } from '../controllers/workoutController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticateToken as any, logWorkout);
router.get('/', authenticateToken as any, getWorkouts);

export default router;
