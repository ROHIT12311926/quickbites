import { useEffect, useState, useCallback } from "react";
import { Search, Mic, SlidersHorizontal } from "lucide-react";
import toast from "react-hot-toast";
import { getRestaurantsApi, getRestaurantMetaApi } from "../../api/resources";
import RestaurantCard from "../../components/restaurant/RestaurantCard";
import { Spinner } from "../../components/common/UI";

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ cuisines: [], categories: [], cities: [] });
  const [filters, setFilters] = useState({ search: "", cuisine: "", category: "", price: "", sort: "" });
  const [showFilters, setShowFilters] = useState(false);
  const [listening, setListening] = useState(false);

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([k, v]) => v && (params[k] = v));
      const res = await getRestaurantsApi(params);
      setRestaurants(res.data.restaurants);
    } catch (err) {
      toast.error("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    getRestaurantMetaApi().then((res) => setMeta(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(fetchRestaurants, 300);
    return () => clearTimeout(t);
  }, [fetchRestaurants]);

  // UNIQUE FEATURE: Voice Search using Web Speech API
  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice search not supported in this browser");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setFilters((f) => ({ ...f, search: transcript }));
      toast.success(`Searching: "${transcript}"`);
    };
    recognition.onerror = () => {
      setListening(false);
      toast.error("Couldn't capture voice input");
    };
    recognition.start();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Restaurants near you</h1>

      <div className="mb-4 flex gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search restaurants, cuisines..."
            className="flex-1 text-sm outline-none"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <button
            onClick={startVoiceSearch}
            className={`rounded-full p-1 ${listening ? "animate-pulse text-brand-500" : "text-gray-400 hover:text-brand-500"}`}
            title="Voice search"
            type="button"
          >
            <Mic size={18} />
          </button>
        </div>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="flex items-center gap-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      {showFilters && (
        <div className="mb-6 flex flex-wrap gap-3 rounded-xl bg-white p-4 shadow-card">
          <select
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
            value={filters.cuisine}
            onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
          >
            <option value="">All Cuisines</option>
            {meta.cuisines.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            {meta.categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
            value={filters.price}
            onChange={(e) => setFilters({ ...filters, price: e.target.value })}
          >
            <option value="">Any Price</option>
            <option value="budget">Budget</option>
            <option value="mid">Mid-range</option>
            <option value="premium">Premium</option>
          </select>

          <select
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm"
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          >
            <option value="">Sort: Newest</option>
            <option value="rating">Sort: Rating</option>
            <option value="cost_low">Sort: Cost (low to high)</option>
            <option value="cost_high">Sort: Cost (high to low)</option>
          </select>

          <button
            onClick={() => setFilters({ search: "", cuisine: "", category: "", price: "", sort: "" })}
            className="text-sm font-medium text-brand-500 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size={32} />
        </div>
      ) : restaurants.length === 0 ? (
        <p className="py-20 text-center text-gray-500">No restaurants found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((r) => (
            <RestaurantCard key={r._id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantList;
