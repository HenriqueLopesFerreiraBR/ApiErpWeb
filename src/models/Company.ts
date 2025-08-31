import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Company extends Model {
  public id!: number;
  public name!: string;
  public cnpj!: string;
  public address!: string;
}

Company.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  cnpj: { type: DataTypes.STRING, allowNull: false, unique: true },
  address: { type: DataTypes.STRING }
}, {
  sequelize,
  modelName: 'Company',
  tableName: 'companies'
});
