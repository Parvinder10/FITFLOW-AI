import { Router } from 'express';
import { AIResponse, EngagementLog, Workflow, User } from '../models';
import { authenticateToken } from '../middleware/authMiddleware';
import sequelize from '../config/database';
import { Op } from 'sequelize';

const router = Router();

router.get('/dashboard', authenticateToken as any, async (req: any, res: any) => {
  try {
    const userId = req.userId;

    // AI Latency & Status
    const aiStats = await AIResponse.findAll({
      where: { userId },
      attributes: [
        [sequelize.fn('AVG', sequelize.col('latency')), 'avgLatency'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'totalResponses'],
      ],
      raw: true
    });

    // Engagement Trends (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const engagementTrends = await EngagementLog.findAll({
      where: {
        userId,
        timestamp: { [Op.gte]: sevenDaysAgo }
      },
      attributes: [
        [sequelize.fn('DATE', sequelize.col('timestamp')), 'date'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: [sequelize.fn('DATE', sequelize.col('timestamp'))],
      order: [[sequelize.fn('DATE', sequelize.col('timestamp')), 'ASC']],
      raw: true
    });

    // Workflow Status
    const workflowStats = await Workflow.findAll({
      where: { userId },
      attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['status'],
      raw: true
    });

    res.json({
      aiStats: aiStats[0],
      engagementTrends,
      workflowStats
    });
  } catch (err) {
    console.error('Analytics Error:', err);
    res.status(500).json({ message: 'Error fetching analytics' });
  }
});

export default router;
