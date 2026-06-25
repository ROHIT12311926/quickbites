import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  foodItem: { type: mongoose.Schema.Types.ObjectId, ref: "FoodItem", required: true },
  name: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // for group orders
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    deliveryAddress: { type: String, required: true },
    paymentMethod: { type: String, enum: ["cod", "card", "upi"], default: "cod" },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed"], default: "pending" },

    status: {
      type: String,
      enum: ["placed", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"],
      default: "placed",
    },
    statusHistory: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],

    // group ordering
    isGroupOrder: { type: Boolean, default: false },
    groupCart: { type: mongoose.Schema.Types.ObjectId, ref: "GroupCart" },

    estimatedDeliveryTime: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
