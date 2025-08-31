import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Stock extends Model {
  public id!: number;
  public productId!: number;
  public quantity!: number;
}

Stock.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false }
}, {
  sequelize,
  modelName: 'Stock',
  tableName: 'stocks'
});
