import FoodItem from "../models/FoodItem.js";
import User from "../models/User.js";

// Simple weather classifier based on temp (no external API key required by default).
// If lat/lng provided and OPENWEATHER key configured later, swap fetch in here.
const classifyWeather = (tempC) => {
  if (tempC > 35) return "very_hot";
  if (tempC >= 30) return "hot";
  if (tempC <= 18) return "cold";
  return "any";
};

// GET /api/ai/recommend?tempC=32&budget=300
// UNIQUE FEATURE: AI Meal Recommender - weather + budget + order history
export const recommendMeals = async (req, res) => {
  try {
    const tempC = req.query.tempC ? Number(req.query.tempC) : 28;
    const budget = req.query.budget ? Number(req.query.budget) : 500;
    const weatherTag = classifyWeather(tempC);

    let favoriteCuisine = "";
    if (req.user) {
      const user = await User.findById(req.user._id);
      favoriteCuisine = user?.orderHistorySummary?.favoriteCuisine || "";
    }

    const weatherFilters = [weatherTag, "any"];
    if (weatherTag === "very_hot") weatherFilters.push("hot"); // very_hot also matches hot-weather items

    const query = {
      isAvailable: true,
      price: { $lte: budget },
      $or: weatherFilters.map((w) => ({ weatherTags: w })),
    };

    let items = await FoodItem.find(query)
      .populate("restaurant", "name city image rating deliveryTimeMinutes")
      .limit(50);

    // score & sort: cuisine match boost, price closeness to budget, rating
    const scored = items.map((item) => {
      let score = item.rating * 10;
      if (favoriteCuisine && item.cuisine?.toLowerCase() === favoriteCuisine.toLowerCase()) score += 25;
      score += Math.max(0, 20 - Math.abs(budget - item.price) / 10);
      if (weatherTag === "very_hot" && item.weatherTags.includes("very_hot")) score += 20;
      if (weatherTag === "hot" && item.weatherTags.includes("hot")) score += 15;
      if (weatherTag === "cold" && item.weatherTags.includes("cold")) score += 15;
      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const recommendations = scored.slice(0, 12).map((s) => s.item);

    res.json({
      success: true,
      basis: { tempC, weatherTag, budget, favoriteCuisine: favoriteCuisine || "none yet" },
      count: recommendations.length,
      recommendations,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/ai/health-score  { calories, protein, carbs, fat }
// UNIQUE FEATURE: Food Health Score estimator (heuristic, no external API)
export const estimateHealthScore = async (req, res) => {
  try {
    const { calories = 0, protein = 0, carbs = 0, fat = 0 } = req.body;

    // Heuristic: reward protein density, penalize high calorie/fat density.
    let score = 100;
    if (calories > 800) score -= 30;
    else if (calories > 500) score -= 15;
    else if (calories > 300) score -= 5;

    if (fat > 30) score -= 20;
    else if (fat > 15) score -= 10;

    if (protein >= 20) score += 10;
    else if (protein < 5) score -= 10;

    if (carbs > 80) score -= 10;

    score = Math.max(0, Math.min(100, score));

    let label = "Moderate";
    if (score >= 75) label = "Healthy";
    else if (score <= 35) label = "Indulgent";

    res.json({ success: true, healthScore: score, label });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
