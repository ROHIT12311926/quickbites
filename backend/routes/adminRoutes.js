import express from "express";
import {
  getAllUsers,
  updateUserRole,
  toggleBlockUser,
  deleteUser,
  adminGetRestaurants,
  toggleApproveRestaurant,
  getAnalytics,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();
router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);
router.put("/users/:id/block", toggleBlockUser);
router.delete("/users/:id", deleteUser);

router.get("/restaurants", adminGetRestaurants);
router.put("/restaurants/:id/approve", toggleApproveRestaurant);

router.get("/analytics", getAnalytics);

export default router;
