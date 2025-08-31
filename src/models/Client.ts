import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Client extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public phone!: string;
}

Client.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true },
  phone: { type: DataTypes.STRING }
}, {
  sequelize,
  modelName: 'Client',
  tableName: 'clients'
});
