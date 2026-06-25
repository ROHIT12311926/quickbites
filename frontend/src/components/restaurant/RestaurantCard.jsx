import { Link } from "react-router-dom";
import { Star, Clock } from "lucide-react";

const RestaurantCard = ({ restaurant }) => (
  <Link
    to={`/restaurants/${restaurant._id}`}
    className="group overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="h-40 w-full overflow-hidden bg-gray-200">
      {restaurant.image ? (
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-gray-400">No Image</div>
      )}
    </div>
    <div className="p-4">
      <div className="flex items-start justify-between">
        <h3 className="line-clamp-2 font-bold text-gray-800">{restaurant.name}</h3>
        <span className="flex shrink-0 items-center gap-1 rounded bg-green-600 px-1.5 py-0.5 text-xs font-bold text-white">
          <Star size={12} fill="white" /> {restaurant.rating?.toFixed(1) || "New"}
        </span>
      </div>
      <p className="mt-1 truncate text-sm text-gray-500">{restaurant.cuisines?.join(", ")}</p>
      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <span>₹{restaurant.avgCostForTwo} for two</span>
        <span className="flex items-center gap-1">
          <Clock size={12} /> {restaurant.deliveryTimeMinutes} min
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-400">{restaurant.city}</p>
    </div>
  </Link>
);

export default RestaurantCard;
