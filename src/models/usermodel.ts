import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class User extends Model {
  public id!: number; 
  public name!: string;
  public email!: string;
  public password!: string;
  public role!: "Learner" | "Faculty";
  public education_level?: "School" | "Diploma" | "UG" | "PG";
  public phone?: string;
  public preferred_language?: string;
  public profile_picture?: string;
  public is_verified!: boolean;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,  
      primaryKey: true
    },

    name: { type: DataTypes.STRING, allowNull: false },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },

    password: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    role: {
      type: DataTypes.ENUM("Learner", "Faculty"),
      allowNull: false
    },

    education_level: {
      type: DataTypes.ENUM("School", "Diploma", "UG", "PG")
    },

    phone: DataTypes.STRING,
    preferred_language: DataTypes.STRING,
    profile_picture: DataTypes.TEXT,

    is_verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true
  }
);