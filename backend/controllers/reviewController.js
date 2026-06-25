import Review from "../models/Review.js";
import Restaurant from "../models/Restaurant.js";

const recalcRestaurantRating = async (restaurantId) => {
  const reviews = await Review.find({ restaurant: restaurantId });
  const numReviews = reviews.length;
  const rating = numReviews ? reviews.reduce((s, r) => s + r.rating, 0) / numReviews : 0;
  await Restaurant.findByIdAndUpdate(restaurantId, { rating: rating.toFixed(1), numReviews });
};

export const addReview = async (req, res) => {
  try {
    const { restaurant, order, rating, comment } = req.body;
    if (!restaurant || !rating) {
      return res.status(400).json({ success: false, message: "restaurant and rating required" });
    }

    const review = await Review.create({ user: req.user._id, restaurant, order, rating, comment });
    await recalcRestaurantRating(restaurant);

    res.status(201).json({ success: true, review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getRestaurantReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ restaurant: req.params.restaurantId })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: "Review not found" });

    if (req.user.role !== "admin" && String(review.user) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const restaurantId = review.restaurant;
    await review.deleteOne();
    await recalcRestaurantRating(restaurantId);

    res.json({ success: true, message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
