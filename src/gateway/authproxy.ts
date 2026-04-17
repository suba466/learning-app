import express from "express";
import {
  forgotPassword,
  resetPassword
} from "../auth/authcontroller";
import { forgotLimiter } from "../middleware/rateLimiter";

const router = express.Router();

// Auth Gateway Routes
router.post("/forgot-password", forgotLimiter, forgotPassword);
router.post("/reset-password", resetPassword);

export const authProxy = router;