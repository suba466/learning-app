"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
class User extends sequelize_1.Model {
}
exports.User = User;
User.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: { type: sequelize_1.DataTypes.STRING, allowNull: false },
    email: {
        type: sequelize_1.DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false
    },
    role: {
        type: sequelize_1.DataTypes.ENUM("Learner", "Faculty"),
        allowNull: false
    },
    education_level: {
        type: sequelize_1.DataTypes.ENUM("School", "Diploma", "UG", "PG")
    },
    phone: sequelize_1.DataTypes.STRING,
    preferred_language: sequelize_1.DataTypes.STRING,
    profile_picture: sequelize_1.DataTypes.TEXT,
    is_verified: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize: db_1.sequelize,
    tableName: "users",
    timestamps: true
});
//# sourceMappingURL=usermodel.js.map