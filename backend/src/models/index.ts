import sequelize from '../config/database';
import User from './User';
import Workout from './Workout';
import Workflow from './Workflow';
import EngagementLog from './EngagementLog';
import AIResponse from './AIResponse';
import Notification from './Notification';

// Associations
User.hasMany(Workout, { foreignKey: 'userId' });
Workout.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Workflow, { foreignKey: 'userId' });
Workflow.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(EngagementLog, { foreignKey: 'userId' });
EngagementLog.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(AIResponse, { foreignKey: 'userId' });
AIResponse.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Notification, { foreignKey: 'userId' });
Notification.belongsTo(User, { foreignKey: 'userId' });

export {
  sequelize,
  User,
  Workout,
  Workflow,
  EngagementLog,
  AIResponse,
  Notification
};
