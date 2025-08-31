import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class AccountReceivable extends Model {
  public id!: number;
  public amount!: number;
  public dueDate!: Date;
  public received!: boolean;
  public clientId!: number;
}

AccountReceivable.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  dueDate: { type: DataTypes.DATEONLY, allowNull: false },
  received: { type: DataTypes.BOOLEAN, defaultValue: false },
  clientId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  sequelize,
  modelName: 'AccountReceivable',
  tableName: 'account_receivables'
});
