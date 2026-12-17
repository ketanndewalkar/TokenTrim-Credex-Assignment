import { Router } from "express";
import {
  analyzeWorkload,
  createAndSaveReport,
  getPublicReport,
  getReportOgImage,
} from "../controllers/report.controller.js";
import { createIpRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

const leadCaptureRateLimiter = createIpRateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 10,
  message: "Too many report saves from this IP. Please try again later.",
});

router.post("/analyze", analyzeWorkload);
router.post("/", leadCaptureRateLimiter, createAndSaveReport);
router.get("/:slug", getPublicReport);
router.get("/:slug/og", getReportOgImage);

export default router;
