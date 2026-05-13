import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class AIResponse extends Model {
  public id!: number;
  public userId!: number;
  public prompt!: string;
  public response!: string;
  public latency!: number; // in ms
  public tokens!: number;
  public status!: string; // 'success', 'failed'
}

AIResponse.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  prompt: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  response: {
    type: DataTypes.TEXT,
  },
  latency: {
    type: DataTypes.INTEGER,
  },
  tokens: {
    type: DataTypes.INTEGER,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'success',
  },
}, {
  sequelize,
  modelName: 'AIResponse',
});

export default AIResponse;
