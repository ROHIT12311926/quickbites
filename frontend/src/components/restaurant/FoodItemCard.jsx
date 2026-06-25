import { Plus, Minus, Leaf, Flame } from "lucide-react";
import { useCart } from "../../context/CartContext";

const healthColor = (score) => {
  if (score >= 75) return "bg-green-100 text-green-700";
  if (score >= 40) return "bg-yellow-100 text-yellow-700";
  return "bg-red-100 text-red-700";
};

const FoodItemCard = ({ item, restaurantId }) => {
  const { cart, addToCart, decreaseFromCart } = useCart();
  const cartItem = cart.items.find((i) => i.foodItem === item._id);

  return (
    <div className="flex items-center justify-between gap-4 border-b py-4 last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className={`inline-block h-3 w-3 rounded-sm border ${item.isVeg ? "border-green-600" : "border-red-600"}`}>
            <span className={`m-auto block h-1.5 w-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
          </span>
          <h4 className="font-semibold text-gray-800">{item.name}</h4>
        </div>
        <p className="mt-1 text-sm text-gray-500">{item.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-gray-700">₹{item.price}</span>
          <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${healthColor(item.healthScore)}`}>
            <Leaf size={11} /> Health {item.healthScore}/100
          </span>
          <span className="flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 font-medium text-orange-700">
            <Flame size={11} /> {item.calories} kcal
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-center gap-2">
        <div className="h-20 w-20 overflow-hidden rounded-lg bg-gray-200">
          {item.image && <img src={item.image} alt={item.name} className="h-full w-full object-cover" />}
        </div>
        {!cartItem ? (
          <button
            onClick={() => addToCart(item, restaurantId)}
            className="rounded-lg border border-brand-500 bg-white px-3 py-1 text-xs font-bold text-brand-500 shadow hover:bg-brand-50"
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-brand-500 bg-white px-1 py-1 shadow">
            <button onClick={() => decreaseFromCart(item._id)} className="text-brand-500">
              <Minus size={14} />
            </button>
            <span className="text-sm font-bold text-gray-800">{cartItem.quantity}</span>
            <button onClick={() => addToCart(item, restaurantId)} className="text-brand-500">
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodItemCard;
