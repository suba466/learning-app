import { Request, Response, NextFunction } from "express";

interface RateLimitState {
  count: number;
  cycleStart: number;
  cooldownUntil: number;
}

const store = new Map<string, RateLimitState>();

const WINDOW_SIZE = 15 * 60 * 1000;
const MAX_ATTEMPTS = 3;

const getRandomCooldown = () =>
  Math.floor(Math.random() * (3 * 60 * 1000));

export const forgotLimiter = (req: Request, res: Response, next: NextFunction) => {
  const key = req.ip || req.body?.email || "anonymous";
  const now = Date.now();

  let user = store.get(key);

  // INIT
  if (!user) {
    user = {
      count: 0,
      cycleStart: now,
      cooldownUntil: 0,
    };
  }

  // 1. CHECK COOLDOWN
  if (now < user.cooldownUntil) {
    const remaining = Math.ceil((user.cooldownUntil - now) / 1000);

    return res.status(429).json({
      success: false,
      error: `Cooldown active. Try again after ${remaining} seconds`,
    });
  }

  // 2. 🔥 IMPORTANT FIX: RESET CYCLE AFTER COOLDOWN
  if (user.cooldownUntil > 0 && now >= user.cooldownUntil) {
    user.count = 0;
    user.cycleStart = now;        // NEW FRESH CYCLE
    user.cooldownUntil = 0;       // CLEAR COOLDOWN FLAG
  }

  // 3. RESET AFTER 15 MIN WINDOW
  if (now - user.cycleStart >= WINDOW_SIZE) {
    user.count = 0;
    user.cycleStart = now;
  }

  // 4. COUNT REQUEST
  user.count++;

  // 5. LIMIT EXCEEDED
  if (user.count > MAX_ATTEMPTS) {
    const cooldown = getRandomCooldown();

    user.cooldownUntil = now + cooldown;

    store.set(key, user);

    return res.status(429).json({
      success: false,
      error: `Limit reached. Cooldown: ${Math.ceil(cooldown / 1000)} seconds`,
    });
  }

  store.set(key, user);
  next();
};