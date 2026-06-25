import FoodItem from "../models/FoodItem.js";
import Restaurant from "../models/Restaurant.js";

export const addFoodItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.body.restaurant);
    if (!restaurant) return res.status(404).json({ success: false, message: "Restaurant not found" });

    if (req.user.role !== "admin" && String(restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const item = await FoodItem.create(req.body);
    res.status(201).json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateFoodItem = async (req, res) => {
  try {
    const item = await FoodItem.findById(req.params.id).populate("restaurant");
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    if (req.user.role !== "admin" && String(item.restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    Object.assign(item, req.body);
    await item.save();
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteFoodItem = async (req, res) => {
  try {
    const item = await FoodItem.findById(req.params.id).populate("restaurant");
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    if (req.user.role !== "admin" && String(item.restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await item.deleteOne();
    res.json({ success: true, message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/food/search?q=  (also used by voice search - frontend converts speech to text then hits this)
export const searchFood = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ success: true, items: [] });

    const items = await FoodItem.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { cuisine: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ],
      isAvailable: true,
    })
      .populate("restaurant", "name city image rating")
      .limit(30);

    res.json({ success: true, count: items.length, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/food/mood/:mood  -> happy | study | gym | late_night
export const getFoodByMood = async (req, res) => {
  try {
    const { mood } = req.params;
    const items = await FoodItem.find({ moodTags: mood, isAvailable: true })
      .populate("restaurant", "name city image rating deliveryTimeMinutes")
      .limit(40);
    res.json({ success: true, mood, count: items.length, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
