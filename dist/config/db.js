"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
const env_1 = require("./env");
exports.sequelize = new sequelize_1.Sequelize(env_1.ENV.DB_NAME, env_1.ENV.DB_USER, env_1.ENV.DB_PASS, {
    host: env_1.ENV.DB_HOST,
    dialect: "postgres",
    logging: false
});
//# sourceMappingURL=db.js.map