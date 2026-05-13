import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { Workout, EngagementLog } from '../models';

export const logWorkout = async (req: AuthRequest, res: Response) => {
  try {
    const { type, duration, notes, date } = req.body;
    const userId = req.userId!;

    const workout = await Workout.create({
      userId,
      type,
      duration,
      notes,
      date: date || new Date(),
    });

    await EngagementLog.create({
      userId,
      action: 'workout_logged',
      outcome: 'success',
    });

    res.status(201).json(workout);
  } catch (error) {
    res.status(500).json({ message: 'Error logging workout' });
  }
};

export const getWorkouts = async (req: AuthRequest, res: Response) => {
  try {
    const workouts = await Workout.findAll({
      where: { userId: req.userId },
      order: [['date', 'DESC']]
    });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching workouts' });
  }
};
