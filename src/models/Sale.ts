import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Sale extends Model {
  public id!: number;
  public clientId!: number;
  public total!: number;
  public date!: Date;
}

Sale.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  clientId: { type: DataTypes.INTEGER, allowNull: false },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  sequelize,
  modelName: 'Sale',
  tableName: 'sales'
});
