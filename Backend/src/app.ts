import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import healthRoutes from "./routes/health.route.js";
import intakeRoutes from "./routes/intake.route.js";
import reportRoutes from "./routes/report.route.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
  app.use(
    cors({
      origin: env.corsOrigin.split(",").map((s) => s.trim()),
      credentials: false,
    })
  );
  app.use(express.json({ limit: "64kb" }));

  app.get("/", (_req, res) => {
    res.json({
      service: "TokenTrim by Meterline API",
      status: "ok",
      health: "/api/health",
    });
  });

  app.use("/api", healthRoutes);
  app.use("/api/intake", intakeRoutes);
  app.use("/api/reports", reportRoutes);

  app.use(errorMiddleware);
  return app;
}
