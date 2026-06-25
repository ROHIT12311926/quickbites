import crypto from "crypto";
import GroupCart from "../models/GroupCart.js";
import FoodItem from "../models/FoodItem.js";
import Order from "../models/Order.js";

const genCode = () => crypto.randomBytes(3).toString("hex").toUpperCase();

// POST /api/group-cart  { restaurant }
export const createGroupCart = async (req, res) => {
  try {
    const { restaurant } = req.body;
    const cart = await GroupCart.create({
      code: genCode(),
      host: req.user._id,
      restaurant,
      members: [{ user: req.user._id, name: req.user.name }],
      items: [],
    });
    res.status(201).json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/group-cart/join/:code
export const joinGroupCart = async (req, res) => {
  try {
    const cart = await GroupCart.findOne({ code: req.params.code.toUpperCase() });
    if (!cart) return res.status(404).json({ success: false, message: "Group cart not found" });
    if (cart.status !== "open") return res.status(400).json({ success: false, message: "Group cart is closed" });

    const already = cart.members.some((m) => String(m.user) === String(req.user._id));
    if (!already) {
      cart.members.push({ user: req.user._id, name: req.user.name });
      await cart.save();
    }
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getGroupCart = async (req, res) => {
  try {
    const cart = await GroupCart.findOne({ code: req.params.code.toUpperCase() }).populate(
      "restaurant",
      "name image city"
    );
    if (!cart) return res.status(404).json({ success: false, message: "Group cart not found" });
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/group-cart/:code/items  { foodItemId, quantity }
export const addItemToGroupCart = async (req, res) => {
  try {
    const cart = await GroupCart.findOne({ code: req.params.code.toUpperCase() });
    if (!cart) return res.status(404).json({ success: false, message: "Group cart not found" });
    if (cart.status !== "open") return res.status(400).json({ success: false, message: "Cart is locked" });

    const food = await FoodItem.findById(req.body.foodItemId);
    if (!food) return res.status(404).json({ success: false, message: "Food item not found" });

    cart.items.push({
      foodItem: food._id,
      name: food.name,
      price: food.price,
      quantity: req.body.quantity || 1,
      addedBy: req.user._id,
      addedByName: req.user.name,
    });
    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const removeItemFromGroupCart = async (req, res) => {
  try {
    const cart = await GroupCart.findOne({ code: req.params.code.toUpperCase() });
    if (!cart) return res.status(404).json({ success: false, message: "Group cart not found" });

    cart.items = cart.items.filter((it) => String(it._id) !== req.params.itemId);
    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/group-cart/:code/checkout  (host only) -> creates real Order
export const checkoutGroupCart = async (req, res) => {
  try {
    const cart = await GroupCart.findOne({ code: req.params.code.toUpperCase() });
    if (!cart) return res.status(404).json({ success: false, message: "Group cart not found" });
    if (String(cart.host) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: "Only host can checkout" });
    }
    if (cart.items.length === 0) return res.status(400).json({ success: false, message: "Cart empty" });

    const totalAmount = cart.items.reduce((s, it) => s + it.price * it.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      restaurant: cart.restaurant,
      items: cart.items.map((it) => ({
        foodItem: it.foodItem,
        name: it.name,
        price: it.price,
        quantity: it.quantity,
        addedBy: it.addedBy,
      })),
      totalAmount,
      deliveryAddress: req.body.deliveryAddress || req.user.address,
      paymentMethod: req.body.paymentMethod || "cod",
      isGroupOrder: true,
      groupCart: cart._id,
      statusHistory: [{ status: "placed" }],
      estimatedDeliveryTime: new Date(Date.now() + 35 * 60 * 1000),
    });

    cart.status = "ordered";
    cart.finalOrder = order._id;
    await cart.save();

    res.status(201).json({ success: true, order, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
