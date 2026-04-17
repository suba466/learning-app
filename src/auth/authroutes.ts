import { Router } from "express";
import {
  forgotPassword,
  resetPassword
} from "./authcontroller";
import { forgotLimiter } from "../middleware/rateLimiter";

const router = Router();

router.post("/forgot-password", forgotLimiter, forgotPassword);
router.post("/reset-password", resetPassword);

export default router;