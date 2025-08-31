import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class PaymentMethod extends Model {
  public id!: number;
  public name!: string;
}

PaymentMethod.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false, unique: true }
}, {
  sequelize,
  modelName: 'PaymentMethod',
  tableName: 'payment_methods'
});
