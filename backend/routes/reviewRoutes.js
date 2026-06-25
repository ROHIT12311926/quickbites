import express from "express";
import { addReview, getRestaurantReviews, deleteReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, addReview);
router.get("/restaurant/:restaurantId", getRestaurantReviews);
router.delete("/:id", protect, deleteReview);

export default router;
