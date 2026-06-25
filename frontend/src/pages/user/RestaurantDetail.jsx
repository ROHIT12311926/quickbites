import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Clock, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { getRestaurantByIdApi, getRestaurantReviewsApi } from "../../api/resources";
import FoodItemCard from "../../components/restaurant/FoodItemCard";
import { ReviewItem, AddReviewForm } from "../../components/restaurant/Reviews";
import { Spinner } from "../../components/common/UI";
import { useCart } from "../../context/CartContext";

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cart, total, itemCount } = useCart();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await getRestaurantByIdApi(id);
        setRestaurant(res.data.restaurant);
        setMenu(res.data.menu);
        const revRes = await getRestaurantReviewsApi(id);
        setReviews(revRes.data.reviews);
      } catch (err) {
        toast.error("Failed to load restaurant");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size={32} />
      </div>
    );
  }
  if (!restaurant) return <p className="py-20 text-center text-gray-500">Restaurant not found.</p>;

  const groupedMenu = menu.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 pb-28">
      <div className="overflow-hidden rounded-2xl bg-white shadow-card">
        <div className="h-52 w-full bg-gray-200">
          {restaurant.image && <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />}
        </div>
        <div className="p-5">
          <h1 className="text-2xl font-bold text-gray-800">{restaurant.name}</h1>
          <p className="mt-1 text-sm text-gray-500">{restaurant.cuisines?.join(", ")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1 rounded bg-green-600 px-2 py-0.5 font-bold text-white">
              <Star size={13} fill="white" /> {restaurant.rating?.toFixed(1) || "New"} ({restaurant.numReviews})
            </span>
            <span className="flex items-center gap-1"><Clock size={14} /> {restaurant.deliveryTimeMinutes} min</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> {restaurant.address}, {restaurant.city}</span>
          </div>
          <p className="mt-3 text-sm text-gray-600">{restaurant.description}</p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-card">
        <h2 className="mb-2 text-lg font-bold text-gray-800">Menu</h2>
        {Object.keys(groupedMenu).length === 0 && <p className="text-sm text-gray-500">No items available.</p>}
        {Object.entries(groupedMenu).map(([category, items]) => (
          <div key={category} className="mb-4">
            <h3 className="mb-1 font-semibold text-gray-700">{category}</h3>
            {items.map((item) => (
              <FoodItemCard key={item._id} item={item} restaurantId={restaurant._id} />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-card">
        <h2 className="mb-3 text-lg font-bold text-gray-800">Reviews</h2>
        <AddReviewForm restaurantId={restaurant._id} onAdded={(r) => setReviews((prev) => [r, ...prev])} />
        {reviews.length === 0 ? (
          <p className="text-sm text-gray-500">No reviews yet.</p>
        ) : (
          reviews.map((r) => <ReviewItem key={r._id} review={r} />)
        )}
      </div>

      {cart.restaurant === restaurant._id && itemCount > 0 && (
        <Link
          to="/cart"
          className="fixed bottom-4 left-1/2 z-30 flex w-[90%] max-w-md -translate-x-1/2 items-center justify-between rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white shadow-lg"
        >
          <span>{itemCount} item{itemCount > 1 ? "s" : ""} · ₹{total}</span>
          <span>View Cart →</span>
        </Link>
      )}
    </div>
  );
};

export default RestaurantDetail;
