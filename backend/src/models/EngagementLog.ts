import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class EngagementLog extends Model {
  public id!: number;
  public userId!: number;
  public action!: string; // 'login', 'workout_logged', 'ai_chat', 'workflow_trigger'
  public timestamp!: Date;
  public outcome!: string; // 'success', 'failure'
  public metadata!: object;
}

EngagementLog.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  outcome: {
    type: DataTypes.STRING,
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {},
  },
}, {
  sequelize,
  modelName: 'EngagementLog',
});

export default EngagementLog;
