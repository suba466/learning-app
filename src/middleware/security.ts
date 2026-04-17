import helmet from "helmet";
import cors from "cors";
import { Application } from "express";

export const securityMiddleware = (app: Application) => {
  // SET SECURITY HEADERS
  app.use(helmet());

  // CONFIGURE CORS
  app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  }));
};