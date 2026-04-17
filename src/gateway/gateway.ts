import express from "express";
import { authProxy } from "./authproxy";
import { forgotLimiter } from "../middleware/rateLimiter";

const router = express.Router();

// 1. GATEWAY MIDDLEWARE (applies to all routes passing through this gateway)
router.use(express.json());

// 2. ROUTE SPECIFIC PROTECTION
// Apply rate limiting specifically to forgot-password (which exists inside authProxy)
// Note: forgot-password matches /auth/forgot-password when using this gateway
router.use("/auth/forgot-password", forgotLimiter);

// 3. SERVICE PROXYING
router.use("/auth", authProxy);

export default router;