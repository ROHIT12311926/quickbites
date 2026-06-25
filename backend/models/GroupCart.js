import mongoose from "mongoose";

const groupCartItemSchema = new mongoose.Schema({
  foodItem: { type: mongoose.Schema.Types.ObjectId, ref: "FoodItem", required: true },
  name: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  addedByName: String,
});

const groupCartSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true }, // shareable join code
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    members: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        name: String,
        joinedAt: { type: Date, default: Date.now },
      },
    ],
    items: [groupCartItemSchema],
    status: { type: String, enum: ["open", "locked", "ordered"], default: "open" },
    finalOrder: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  },
  { timestamps: true }
);

export default mongoose.model("GroupCart", groupCartSchema);
