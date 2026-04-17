import { Request, Response } from "express";
import {
  forgotPasswordService,
  resetPasswordService
} from "./authservice";
import { validateEmail, validatePassword } from "../utils/validation";

export const forgotPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email || !validateEmail(email)) {
      return res.status(400).json({ message: "Please provide a valid email address" });
    }

    const ipAddress = req.ip || req.socket.remoteAddress || "Unknown";
    const isSent = await forgotPasswordService(email, ipAddress);

    if (isSent) {
      res.json({ message: "Reset link has been sent to your email" });
    } else {
      res.status(404).json({ message: "Invalid email" });
    }
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};


export const resetPassword = async (req: Request, res: Response) => {
  try {
    const token = req.header("x-reset-token") || req.body.token || req.query.token;
    const { password } = req.body;

    if (!token) {
      throw new Error("Reset token is missing");
    }

    if (!password || !validatePassword(password)) {
      throw new Error("Password must be 6-16 characters long, start with a capital letter, and include a number and special character.");
    }

    await resetPasswordService(token, password);
    res.json({ message: "Password reset successful" });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};