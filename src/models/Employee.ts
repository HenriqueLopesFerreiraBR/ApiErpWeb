import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Employee extends Model {
  public id!: number;
  public name!: string;
  public position!: string;
  public salary!: number;
}

Employee.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  position: { type: DataTypes.STRING, allowNull: false },
  salary: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
}, {
  sequelize,
  modelName: 'Employee',
  tableName: 'employees'
});
