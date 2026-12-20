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
  const allowedOrigins = new Set(
    [env.corsOrigin, env.publicAppUrl]
      .flatMap((val) => val.split(","))
      .map((s) => s.trim().replace(/\/+$/, ""))
      .filter(Boolean)
  );

  const corsOptions: cors.CorsOptions = {
    origin(requestOrigin, callback) {
      // Allow non-browser requests (curl, Render health checks, server-to-server)
      if (!requestOrigin) {
        callback(null, true);
        return;
      }
      const normalized = requestOrigin.trim().replace(/\/+$/, "");
      if (allowedOrigins.has("*") || allowedOrigins.has(normalized)) {
        callback(null, true);
        return;
      }
      callback(new Error(`CORS blocked for origin: ${requestOrigin}`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
    optionsSuccessStatus: 204,
  };

  app.use(cors(corsOptions));
  app.options("*", cors(corsOptions));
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
