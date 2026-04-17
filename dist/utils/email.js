"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendResetEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const env_1 = require("../config/env");
const transporter = nodemailer_1.default.createTransport({
    host: env_1.ENV.EMAIL_HOST,
    port: env_1.ENV.EMAIL_PORT,
    secure: false,
    auth: {
        user: env_1.ENV.EMAIL_USER,
        pass: env_1.ENV.EMAIL_PASS
    }
});
const sendResetEmail = async (to, link) => {
    await transporter.sendMail({
        from: env_1.ENV.EMAIL_FROM,
        to,
        subject: "Password Reset",
        html: `
      <h3>Password Reset Request</h3>
      <p>Click the link below to reset your password:</p>
      <a href="${link}">${link}</a>
      <p>This link expires in 15 minutes.</p>
    `
    });
};
exports.sendResetEmail = sendResetEmail;
//# sourceMappingURL=email.js.map