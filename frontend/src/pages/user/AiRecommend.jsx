import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Sparkles } from "lucide-react";
import { getAiRecommendationsApi } from "../../api/resources";
import { Button, Spinner } from "../../components/common/UI";

const AiRecommend = () => {
  const [tempC, setTempC] = useState(28);
  const [budget, setBudget] = useState(400);
  const [items, setItems] = useState([]);
  const [basis, setBasis] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await getAiRecommendationsApi({ tempC, budget });
      setItems(res.data.recommendations);
      setBasis(res.data.basis);
    } catch {
      toast.error("Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecommendations(); }, []); // eslint-disable-line

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center gap-2">
        <Sparkles className="text-brand-500" />
        <h1 className="text-2xl font-bold text-gray-800">AI Meal Recommender</h1>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl bg-white p-5 shadow-card sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Temperature (°C)</label>
          <input type="range" min={5} max={45} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full" />
          <p className="text-sm text-gray-500">
            {tempC}°C {tempC > 35 && <span className="font-medium text-brand-500">— scorching! cold coffee & mocktails incoming 🧊</span>}
          </p>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Budget (₹)</label>
          <input type="range" min={100} max={1000} step={50} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full" />
          <p className="text-sm text-gray-500">₹{budget}</p>
        </div>
        <div className="flex items-end">
          <Button onClick={fetchRecommendations} loading={loading} className="w-full">Get Recommendations</Button>
        </div>
      </div>

      {basis && (
        <p className="mb-4 text-sm text-gray-500">
          Based on: {basis.tempC}°C ({basis.weatherTag.replace(/_/g, " ")}), budget ₹{basis.budget}, favorite cuisine: {basis.favoriteCuisine}
        </p>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size={32} /></div>
      ) : items.length === 0 ? (
        <p className="text-gray-500">No matches found. Try adjusting filters.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <a
              key={item._id}
              href={`/restaurants/${item.restaurant?._id}`}
              className="flex gap-3 rounded-xl bg-white p-4 shadow-card hover:shadow-lg"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                {item.image && <img src={item.image} alt={item.name} className="h-full w-full object-cover" />}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">{item.restaurant?.name}</p>
                <p className="mt-1 text-sm font-bold text-brand-500">₹{item.price}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiRecommend;
