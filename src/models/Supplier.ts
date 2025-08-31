import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Supplier extends Model {
  public id!: number;
  public name!: string;
  public contact!: string;
}

Supplier.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  contact: { type: DataTypes.STRING }
}, {
  sequelize,
  modelName: 'Supplier',
  tableName: 'suppliers'
});
