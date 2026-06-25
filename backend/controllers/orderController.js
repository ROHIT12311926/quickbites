import Order from "../models/Order.js";
import FoodItem from "../models/FoodItem.js";
import User from "../models/User.js";
import Restaurant from "../models/Restaurant.js";

export const placeOrder = async (req, res) => {
  try {
    const { restaurant, items, deliveryAddress, paymentMethod, isGroupOrder, groupCart } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    let totalAmount = 0;
    const orderItems = [];
    for (const it of items) {
      const food = await FoodItem.findById(it.foodItem);
      if (!food) continue;
      const qty = it.quantity || 1;
      totalAmount += food.price * qty;
      orderItems.push({
        foodItem: food._id,
        name: food.name,
        price: food.price,
        quantity: qty,
        addedBy: it.addedBy || req.user._id,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      restaurant,
      items: orderItems,
      totalAmount,
      deliveryAddress: deliveryAddress || req.user.address,
      paymentMethod: paymentMethod || "cod",
      isGroupOrder: !!isGroupOrder,
      groupCart: groupCart || undefined,
      statusHistory: [{ status: "placed" }],
      estimatedDeliveryTime: new Date(Date.now() + 35 * 60 * 1000),
    });

    // update simple order history summary for AI recommender
    const restDoc = await Restaurant.findById(restaurant);
    if (restDoc) {
      const user = await User.findById(req.user._id);
      user.orderHistorySummary.favoriteCuisine = restDoc.cuisines?.[0] || user.orderHistorySummary.favoriteCuisine;
      const prevAvg = user.orderHistorySummary.avgOrderValue || 0;
      user.orderHistorySummary.avgOrderValue = prevAvg ? (prevAvg + totalAmount) / 2 : totalAmount;
      await user.save();
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("restaurant", "name image city")
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("restaurant", "name image city owner");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    const isOwnerOfOrder = String(order.user) === String(req.user._id);
    const isRestaurantOwner = String(order.restaurant.owner) === String(req.user._id);
    if (!isOwnerOfOrder && !isRestaurantOwner && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/orders/:id/status  (owner/admin only) - drives order tracking
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const valid = ["placed", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];
    if (!valid.includes(status)) return res.status(400).json({ success: false, message: "Invalid status" });

    const order = await Order.findById(req.params.id).populate("restaurant", "owner");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (req.user.role !== "admin" && String(order.restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    order.status = status;
    order.statusHistory.push({ status });
    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/orders/restaurant/:restaurantId (owner dashboard)
export const getRestaurantOrders = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).json({ success: false, message: "Restaurant not found" });

    if (req.user.role !== "admin" && String(restaurant.owner) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const orders = await Order.find({ restaurant: req.params.restaurantId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
