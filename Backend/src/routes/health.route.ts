import { Router } from "express";
import { getHealth, getModels } from "../controllers/health.controller.js";

const router = Router();

router.get("/health", getHealth);
router.get("/models", getModels);

export default router;
