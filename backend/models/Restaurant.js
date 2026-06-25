import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    cuisines: [{ type: String }],
    categories: [{ type: String }], // e.g. "Fast Food", "Fine Dine", "Cafe"
    address: { type: String, required: true },
    city: { type: String, required: true, index: true },
    location: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 },
    },
    priceRange: { type: String, enum: ["budget", "mid", "premium"], default: "mid" },
    avgCostForTwo: { type: Number, default: 300 },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    isOpen: { type: Boolean, default: true },
    openingTime: { type: String, default: "09:00" },
    closingTime: { type: String, default: "23:00" },
    isApproved: { type: Boolean, default: true },
    deliveryTimeMinutes: { type: Number, default: 35 },
  },
  { timestamps: true }
);

restaurantSchema.index({ name: "text", cuisines: "text", city: "text" });

export default mongoose.model("Restaurant", restaurantSchema);
