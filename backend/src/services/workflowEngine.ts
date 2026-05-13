import { User, Workflow, Notification } from '../models';
import * as aiService from '../services/aiService';
import { io } from '../server';
import { Op } from 'sequelize';

export const processInactivityWorkflows = async () => {
  console.log('Running inactivity check workflow...');
  
  const INACTIVITY_THRESHOLD_DAYS = 3;
  const thresholdDate = new Date();
  thresholdDate.setDate(thresholdDate.getDate() - INACTIVITY_THRESHOLD_DAYS);

  try {
    // Find users inactive for more than X days
    const inactiveUsers = await User.findAll({
      where: {
        lastActive: {
          [Op.lt]: thresholdDate,
        },
      },
    });

    for (const user of inactiveUsers) {
      // Check if a workflow already exists or was recently run
      const [workflow, created] = await Workflow.findOrCreate({
        where: {
          userId: user.id,
          type: 'inactivity_reminder',
          status: 'active',
        },
        defaults: {
          userId: user.id,
          type: 'inactivity_reminder',
          status: 'active',
          lastRun: new Date(0),
        }
      });

      const oneDayAgo = new Date();
      oneDayAgo.setDate(oneDayAgo.getDate() - 1);

      if (workflow.lastRun < oneDayAgo) {
        console.log(`Triggering inactivity reminder for ${user.name}`);
        
        try {
          const message = await aiService.generateMotivationalMessage(user.name, INACTIVITY_THRESHOLD_DAYS);
          
          // Create Notification
          await Notification.create({
            userId: user.id,
            message: message!,
            type: 'warning',
          });

          // Send Real-time notification
          io.to(user.id.toString()).emit('notification', {
            message: 'New motivational message from your coach!',
            content: message,
          });

          workflow.lastRun = new Date();
          workflow.status = 'active';
          await workflow.save();
          
        } catch (err) {
          console.error(`Failed to execute workflow for user ${user.id}:`, err);
          workflow.status = 'failed';
          await workflow.save();
        }
      }
    }
  } catch (error) {
    console.error('Inactivity Workflow Engine Error:', error);
  }
};

// Start the engine (simple interval for demonstration)
export const startWorkflowEngine = () => {
  // Check every hour
  setInterval(processInactivityWorkflows, 3600000);
  // Run once on startup
  processInactivityWorkflows();
};
