import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Workout extends Model {
  public id!: number;
  public userId!: number;
  public type!: string;
  public duration!: number; // in minutes
  public date!: Date;
  public notes!: string;
}

Workout.init({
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
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  notes: {
    type: DataTypes.TEXT,
  },
}, {
  sequelize,
  modelName: 'Workout',
});

export default Workout;
