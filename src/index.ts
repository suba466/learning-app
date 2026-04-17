import express from "express";
import { securityMiddleware } from "./middleware/security";
import apiGateway from "./gateway/gateway";
import { errorHandler } from "./middleware/errorHandler";
import { sequelize } from "./config/db";

const app = express();

// 1. SECURITY & GLOBAL MIDDLEWARE
securityMiddleware(app);
app.use(express.json()); // Parser needed for the gateway to read bodies

// 2. API GATEWAY
app.use("/api/v1", apiGateway);

// 3. GLOBAL ERROR HANDLER (Must be last)
app.use(errorHandler);

// 4. DATABASE & SERVER START
sequelize.sync()
  .then(() => {
    console.log("DB Connected");
    app.listen(5000, () => {
      console.log("Server running on port 5000 (SECURED GATEWAY)");
    });
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });