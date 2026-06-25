import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { placeOrderApi } from "../../api/resources";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { Button, Input } from "../../components/common/UI";

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }
    setLoading(true);
    try {
      const res = await placeOrderApi({
        restaurant: cart.restaurant,
        items: cart.items,
        deliveryAddress: address,
        paymentMethod,
      });
      clearCart();
      toast.success("Order placed!");
      navigate(`/orders/${res.data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Checkout</h1>

      <div className="rounded-2xl bg-white p-5 shadow-card">
        <h2 className="mb-2 font-semibold text-gray-700">Delivery Address</h2>
        <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter your address" />

        <h2 className="mb-2 mt-4 font-semibold text-gray-700">Payment Method</h2>
        <div className="mb-4 flex gap-3">
          {["cod", "card", "upi"].map((m) => (
            <button
              key={m}
              onClick={() => setPaymentMethod(m)}
              className={`flex-1 rounded-lg border py-2 text-sm font-medium uppercase ${
                paymentMethod === m ? "border-brand-500 bg-brand-50 text-brand-600" : "border-gray-300 text-gray-600"
              }`}
            >
              {m === "cod" ? "Cash on Delivery" : m}
            </button>
          ))}
        </div>

        <div className="mb-4 rounded-lg bg-gray-50 p-3">
          {cart.items.map((item) => (
            <div key={item.foodItem} className="flex justify-between text-sm text-gray-600">
              <span>{item.name} x {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t pt-2 font-bold text-gray-800">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        <Button onClick={handlePlaceOrder} loading={loading} className="w-full">
          Place Order
        </Button>
      </div>
    </div>
  );
};

export default Checkout;
