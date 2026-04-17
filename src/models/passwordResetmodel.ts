import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/db";

export class PasswordReset extends Model {
  public id!: number;      
  public user_id!: number;  
  public token_hash!: string;
  public expires_at!: Date;
  public used!: boolean;
  public ip_address!: string;
}

PasswordReset.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    user_id: {
      type: DataTypes.INTEGER, 
      allowNull: false
    },

    token_hash: {
      type: DataTypes.TEXT,
      allowNull: false
    },

    expires_at: {
      type: DataTypes.DATE,
      allowNull: false
    },

    used: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    ip_address: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: "password_resets",
    timestamps: true,
    updatedAt: false
  }
);