import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Service extends Model {
  public id!: number;
  public name!: string;
  public price!: number;
}

Service.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
}, {
  sequelize,
  modelName: 'Service',
  tableName: 'services'
});
