import express from "express";
import { recommendMeals, estimateHealthScore } from "../controllers/aiController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/recommend", optionalAuth, recommendMeals);
router.post("/health-score", estimateHealthScore);

export default router;
