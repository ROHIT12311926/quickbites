import mongoose from "mongoose";

const foodItemSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    price: { type: Number, required: true },
    isVeg: { type: Boolean, default: true },
    category: { type: String, default: "Main Course" }, // Starter, Main Course, Dessert, Beverage
    cuisine: { type: String, default: "" },

    // UNIQUE FEATURE: mood tags
    moodTags: [{ type: String, enum: ["happy", "study", "gym", "late_night"] }],

    // UNIQUE FEATURE: health score
    calories: { type: Number, default: 0 },
    healthScore: { type: Number, min: 0, max: 100, default: 50 }, // higher = healthier
    macros: {
      protein: { type: Number, default: 0 },
      carbs: { type: Number, default: 0 },
      fat: { type: Number, default: 0 },
    },

    weatherTags: [{ type: String, enum: ["hot", "very_hot", "cold", "rainy", "any"] }],
    isAvailable: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

foodItemSchema.index({ name: "text", cuisine: "text" });

export default mongoose.model("FoodItem", foodItemSchema);
