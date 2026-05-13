import { Router } from 'express';
import { Workflow } from '../models';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticateToken as any, async (req: any, res: any) => {
  try {
    const workflows = await Workflow.findAll({
      where: { userId: req.userId },
      order: [['lastRun', 'DESC']]
    });
    res.json(workflows);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching workflows' });
  }
});

router.post('/:id/retry', authenticateToken as any, async (req: any, res: any) => {
  try {
    const workflow = await Workflow.findOne({
      where: { id: req.params.id, userId: req.userId }
    });
    if (!workflow) return res.status(404).json({ message: 'Workflow not found' });
    
    workflow.status = 'active';
    await workflow.save();
    res.json({ message: 'Workflow retrying...' });
  } catch (err) {
    res.status(500).json({ message: 'Error retrying workflow' });
  }
});

export default router;
