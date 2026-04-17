import { Request, Response, NextFunction } from "express";

/**
 * GLOBAL ERROR HANDLER
 * Ensures that the API always returns a JSON error and doesn't leak sensitive info.
 */
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`[ERROR] ${req.method} ${req.url}:`, err.message);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    status: "error",
    message: message,
    // stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
};
