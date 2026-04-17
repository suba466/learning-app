"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordReset = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
class PasswordReset extends sequelize_1.Model {
}
exports.PasswordReset = PasswordReset;
PasswordReset.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    user_id: {
        type: sequelize_1.DataTypes.INTEGER, // ✅ changed
        allowNull: false
    },
    token_hash: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false
    },
    expires_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false
    },
    used: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    sequelize: db_1.sequelize,
    tableName: "password_resets",
    timestamps: true,
    updatedAt: false
});
//# sourceMappingURL=passwordResetmodel.js.map