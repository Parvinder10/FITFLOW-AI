import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Workflow extends Model {
  public id!: number;
  public userId!: number;
  public type!: string; // 'inactivity_reminder', 'goal_followup', etc.
  public status!: string; // 'active', 'paused', 'completed', 'failed'
  public lastRun!: Date;
  public metadata!: object;
}

Workflow.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'active',
  },
  lastRun: {
    type: DataTypes.DATE,
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {},
  },
}, {
  sequelize,
  modelName: 'Workflow',
});

export default Workflow;
