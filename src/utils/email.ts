import nodemailer from "nodemailer";
import { ENV } from "../config/env";

const transporter = nodemailer.createTransport({
  host: ENV.EMAIL_HOST,
  port: ENV.EMAIL_PORT,
  secure: false,
  auth: {
    user: ENV.EMAIL_USER,
    pass: ENV.EMAIL_PASS
  }
});

export const sendResetEmail = async (to: string, link: string) => {
  await transporter.sendMail({
    from: ENV.EMAIL_FROM,
    to,
    subject: "Password Reset",
    html: `
      <h3>Password Reset Request</h3>
      <p>Click the link below to reset your password:</p>
      <a href="${link}">Click here to reset your password</a>
      <p>This link expires in 3 minutes.</p>
    `
  });
};