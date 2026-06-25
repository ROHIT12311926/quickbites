import { useState } from "react";
import toast from "react-hot-toast";
import { Smile, BookOpen, Dumbbell, Moon } from "lucide-react";
import { getFoodByMoodApi } from "../../api/resources";
import { Spinner } from "../../components/common/UI";

const MOODS = [
  { key: "happy", label: "Happy", icon: Smile, color: "bg-yellow-100 text-yellow-700" },
  { key: "study", label: "Study", icon: BookOpen, color: "bg-blue-100 text-blue-700" },
  { key: "gym", label: "Gym", icon: Dumbbell, color: "bg-green-100 text-green-700" },
  { key: "late_night", label: "Late Night", icon: Moon, color: "bg-purple-100 text-purple-700" },
];

const MoodMode = () => {
  const [activeMood, setActiveMood] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const selectMood = async (mood) => {
    setActiveMood(mood);
    setLoading(true);
    try {
      const res = await getFoodByMoodApi(mood);
      setItems(res.data.items);
    } catch {
      toast.error("Failed to load mood-based menu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Mood Based Food Selection</h1>
      <p className="mb-6 text-sm text-gray-500">Pick your mood, we'll pick your food.</p>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {MOODS.map(({ key, label, icon: Icon, color }) => (
          <button
            key={key}
            onClick={() => selectMood(key)}
            className={`flex flex-col items-center gap-2 rounded-2xl p-5 shadow-card transition hover:-translate-y-1 ${
              activeMood === key ? "ring-2 ring-brand-500" : ""
            } bg-white`}
          >
            <div className={`rounded-full p-3 ${color}`}>
              <Icon size={24} />
            </div>
            <span className="font-semibold text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size={32} /></div>
      ) : activeMood && items.length === 0 ? (
        <p className="text-gray-500">No items found for this mood yet.</p>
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

export default MoodMode;
