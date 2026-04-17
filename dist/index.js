"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authroutes_1 = __importDefault(require("./auth/authroutes"));
const db_1 = require("./config/db");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/auth", authroutes_1.default);
db_1.sequelize.sync()
    .then(() => {
    console.log("DB Connected");
    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
})
    .catch((err) => {
    console.error("Unable to connect to the database:", err);
});
//# sourceMappingURL=index.js.map