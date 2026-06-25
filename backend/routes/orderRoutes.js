import express from "express";
import {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getRestaurantOrders,
} from "../controllers/orderController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, placeOrder);
router.get("/mine", protect, getMyOrders);
router.get("/restaurant/:restaurantId", protect, authorize("owner", "admin"), getRestaurantOrders);
router.get("/:id", protect, getOrderById);
router.put("/:id/status", protect, authorize("owner", "admin"), updateOrderStatus);

export default router;
