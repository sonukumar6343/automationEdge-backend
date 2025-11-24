import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Language = sequelize.define(
  "Language",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    extension: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
  },
  {
    tableName: "languages",
    timestamps: false,
  }
);

export default Language;
