import Restaurant from "../models/Restaurant.js";
import FoodItem from "../models/FoodItem.js";

// GET /api/restaurants?search=&city=&cuisine=&category=&price=&sort=
export const getRestaurants = async (req, res) => {
  try {
    const { search, city, cuisine, category, price, sort } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { cuisines: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
      ];
    }
    if (city) query.city = { $regex: city, $options: "i" };
    if (cuisine) query.cuisines = { $regex: cuisine, $options: "i" };
    if (category) query.categories = { $regex: category, $options: "i" };
    if (price) query.priceRange = price;

    let sortOption = { createdAt: -1 };
    if (sort === "rating") sortOption = { rating: -1 };
    if (sort === "cost_low") sortOption = { avgCostForTwo: 1 };
    if (sort === "cost_high") sortOption = { avgCostForTwo: -1 };

    const restaurants = await Restaurant.find(query).sort(sortOption);
    res.json({ success: true, count: restaurants.length, restaurants });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id).populate("owner", "name email");
    if (!restaurant) return res.status(404).json({ success: false, message: "Restaurant not found" });

    const menu = await FoodItem.find({ restaurant: restaurant._id, isAvailable: true });
    res.json({ success: true, restaurant, menu });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create({ ...req.body, owner: req.user._id });
    res.status(201).json({ success: true, restaurant });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ success: false, message: "Not found" });

    if (req.user.role !== "admin" && String(restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    Object.assign(restaurant, req.body);
    await restaurant.save();
    res.json({ success: true, restaurant });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ success: false, message: "Not found" });

    if (req.user.role !== "admin" && String(restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await restaurant.deleteOne();
    await FoodItem.deleteMany({ restaurant: restaurant._id });
    res.json({ success: true, message: "Restaurant deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/restaurants/owner/mine
export const getMyRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ owner: req.user._id });
    res.json({ success: true, restaurants });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/restaurants/meta/categories - distinct categories/cuisines for filter UI
export const getMeta = async (req, res) => {
  try {
    const cuisines = await Restaurant.distinct("cuisines");
    const categories = await Restaurant.distinct("categories");
    const cities = await Restaurant.distinct("city");
    res.json({ success: true, cuisines, categories, cities });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
