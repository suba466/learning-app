"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authcontroller_1 = require("./authcontroller");
const rateLimiter_1 = require("../middleware/rateLimiter");
const router = (0, express_1.Router)();
router.post("/register", authcontroller_1.register);
router.post("/login", rateLimiter_1.loginLimiter, authcontroller_1.login);
router.post("/forgot-password", authcontroller_1.forgotPassword);
router.post("/reset-password", authcontroller_1.resetPassword);
exports.default = router;
//# sourceMappingURL=authroutes.js.map