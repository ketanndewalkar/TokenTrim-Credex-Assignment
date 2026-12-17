import { Router } from "express";
import { parseIntake } from "../controllers/intake.controller.js";
import { createIpRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

const intakeRateLimiter = createIpRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 15,
  message:
    "Rate limit exceeded for AI intake (15 requests/hour). Please use the manual workload builder.",
});

router.post("/parse", intakeRateLimiter, parseIntake);

export default router;
