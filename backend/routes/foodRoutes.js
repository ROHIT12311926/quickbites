import express from "express";
import {
  addFoodItem,
  updateFoodItem,
  deleteFoodItem,
  searchFood,
  getFoodByMood,
} from "../controllers/foodController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/search", searchFood);
router.get("/mood/:mood", getFoodByMood);
router.post("/", protect, authorize("owner", "admin"), addFoodItem);
router.put("/:id", protect, authorize("owner", "admin"), updateFoodItem);
router.delete("/:id", protect, authorize("owner", "admin"), deleteFoodItem);

export default router;
