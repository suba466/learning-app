"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordService = exports.forgotPasswordService = exports.loginUserService = exports.registerUserService = void 0;
const crypto_1 = __importDefault(require("crypto"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const usermodel_1 = require("../models/usermodel");
const hash_1 = require("../utils/hash");
const token_1 = require("../utils/token");
const email_1 = require("../utils/email");
const passwordResetmodel_1 = require("../models/passwordResetmodel");
const env_1 = require("../config/env");
const registerUserService = async (userData) => {
    const existingUser = await usermodel_1.User.findOne({ where: { email: userData.email } });
    if (existingUser) {
        throw new Error("Email already registered");
    }
    const hashedPassword = await (0, hash_1.hashPassword)(userData.password);
    const user = await usermodel_1.User.create({
        ...userData,
        password: hashedPassword,
    });
    return user;
};
exports.registerUserService = registerUserService;
const loginUserService = async (email, pass) => {
    const user = await usermodel_1.User.findOne({ where: { email } });
    if (!user) {
        throw new Error("Invalid email or password");
    }
    const isMatch = await (0, hash_1.comparePassword)(pass, user.password);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.get('role') }, // Use .get('role') to safely access it if it's an enum
    env_1.ENV.JWT_SECRET, { expiresIn: "1h" });
    return { user, token };
};
exports.loginUserService = loginUserService;
const forgotPasswordService = async (email) => {
    const user = await usermodel_1.User.findOne({ where: { email } });
    if (!user)
        return false;
    const { token, hash } = (0, token_1.generateToken)();
    await passwordResetmodel_1.PasswordReset.create({
        user_id: user.id,
        token_hash: hash,
        expires_at: new Date(Date.now() + 15 * 60 * 1000)
    });
    const link = `http://localhost:3000/reset-password?token=${token}`;
    await (0, email_1.sendResetEmail)(user.email, link);
    return true;
};
exports.forgotPasswordService = forgotPasswordService;
const resetPasswordService = async (token, password) => {
    const hash = crypto_1.default
        .createHash("sha256")
        .update(token)
        .digest("hex");
    const record = await passwordResetmodel_1.PasswordReset.findOne({
        where: { token_hash: hash, used: false }
    });
    if (!record || record.expires_at < new Date()) {
        throw new Error("Invalid or expired token");
    }
    const user = await usermodel_1.User.findByPk(record.user_id);
    if (!user) {
        throw new Error("User found in reset record no longer exists");
    }
    user.password = await (0, hash_1.hashPassword)(password);
    await user.save();
    record.used = true;
    await record.save();
};
exports.resetPasswordService = resetPasswordService;
//# sourceMappingURL=authservice.js.map