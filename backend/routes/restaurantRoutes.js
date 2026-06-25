import express from "express";
import {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getMyRestaurants,
  getMeta,
} from "../controllers/restaurantController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/meta/filters", getMeta);
router.get("/owner/mine", protect, authorize("owner", "admin"), getMyRestaurants);
router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);
router.post("/", protect, authorize("owner", "admin"), createRestaurant);
router.put("/:id", protect, authorize("owner", "admin"), updateRestaurant);
router.delete("/:id", protect, authorize("owner", "admin"), deleteRestaurant);

export default router;
