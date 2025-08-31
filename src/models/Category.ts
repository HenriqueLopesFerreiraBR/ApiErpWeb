import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database"

export class Category extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
  }
);
