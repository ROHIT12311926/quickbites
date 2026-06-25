import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getRestaurantsApi } from "../../api/resources";
import RestaurantCard from "../restaurant/RestaurantCard";
import { Spinner } from "../common/UI";

const FeaturedRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRestaurantsApi({ sort: "rating" })
      .then((res) => setRestaurants(res.data.restaurants.slice(0, 6)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && restaurants.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">Top rated</p>
          <h2 className="font-display mt-1 text-3xl font-medium text-neutral-900">Restaurants people love</h2>
        </div>
        <Link
          to="/restaurants"
          className="hidden items-center gap-1 text-sm font-semibold text-brand-500 hover:underline sm:flex"
        >
          See all <ArrowRight size={15} />
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size={28} /></div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => (
            <RestaurantCard key={r._id} restaurant={r} />
          ))}
        </div>
      )}

      <Link to="/restaurants" className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold text-brand-500 hover:underline sm:hidden">
        See all restaurants <ArrowRight size={15} />
      </Link>
    </section>
  );
};

export default FeaturedRestaurants;
