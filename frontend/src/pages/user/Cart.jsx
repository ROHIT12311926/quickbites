import { Link, useNavigate } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { Button } from "../../components/common/UI";

const Cart = () => {
  const { cart, addToCart, decreaseFromCart, removeFromCart, total } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-lg font-semibold text-gray-700">Your cart is empty</p>
        <Link to="/restaurants" className="mt-3 text-brand-500 hover:underline">Browse restaurants</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Your Cart</h1>
      <div className="rounded-2xl bg-white p-5 shadow-card">
        {cart.items.map((item) => (
          <div key={item.foodItem} className="flex items-center justify-between border-b py-3 last:border-0">
            <div>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-sm text-gray-500">₹{item.price} x {item.quantity}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-gray-300 px-2 py-1">
                <button onClick={() => decreaseFromCart(item.foodItem)}><Minus size={14} /></button>
                <span className="text-sm font-bold">{item.quantity}</span>
                <button onClick={() => addToCart({ _id: item.foodItem, name: item.name, price: item.price }, cart.restaurant)}>
                  <Plus size={14} />
                </button>
              </div>
              <button onClick={() => removeFromCart(item.foodItem)} className="text-red-400 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <span className="text-lg font-bold text-gray-800">Total</span>
          <span className="text-lg font-bold text-gray-800">₹{total}</span>
        </div>

        <Button onClick={() => navigate("/checkout")} className="mt-4 w-full">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};

export default Cart;
