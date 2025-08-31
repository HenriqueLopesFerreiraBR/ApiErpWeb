import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class AccountPayable extends Model {
  public id!: number;
  public amount!: number;
  public dueDate!: Date;
  public paid!: boolean;
  public supplierId!: number;
}

AccountPayable.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  dueDate: { type: DataTypes.DATEONLY, allowNull: false },
  paid: { type: DataTypes.BOOLEAN, defaultValue: false },
  supplierId: { type: DataTypes.INTEGER, allowNull: false },
}, {
  sequelize,
  modelName: 'AccountPayable',
  tableName: 'account_payables'
});
