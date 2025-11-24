import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./User.js";
import Language from "./Language.js";

const Generation = sequelize.define(
  "Generation",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    languageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Language,
        key: "id",
      },
    },
    prompt: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    code: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "generations",
    timestamps: true,
    updatedAt: false,
    indexes: [
      {
        name: "idx_user_created",
        fields: ["userId", "createdAt"],
      },
      {
        name: "idx_language",
        fields: ["languageId"],
      },
    ],
  }
);

// Associations
Generation.belongsTo(User, { foreignKey: "userId", as: "user" });
Generation.belongsTo(Language, { foreignKey: "languageId", as: "language" });
User.hasMany(Generation, { foreignKey: "userId", as: "generations" });
Language.hasMany(Generation, { foreignKey: "languageId", as: "generations" });

export default Generation;
