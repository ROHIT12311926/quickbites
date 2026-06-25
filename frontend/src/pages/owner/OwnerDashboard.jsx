import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getMyRestaurantsApi,
  createRestaurantApi,
  updateRestaurantApi,
  deleteRestaurantApi,
  addFoodItemApi,
  updateFoodItemApi,
  deleteFoodItemApi,
  getRestaurantOrdersApi,
  updateOrderStatusApi,
  getRestaurantByIdApi,
} from "../../api/resources";
import { Button, Input, Spinner } from "../../components/common/UI";
import { Trash2, Pencil, Plus } from "lucide-react";

const emptyRestaurant = {
  name: "", description: "", image: "", address: "", city: "",
  cuisines: "", categories: "", priceRange: "mid", avgCostForTwo: 300, deliveryTimeMinutes: 30,
};

const emptyFood = {
  name: "", description: "", image: "", price: "", category: "Main Course", cuisine: "",
  isVeg: true, calories: "", healthScore: 50, moodTags: [], weatherTags: ["any"],
};

const MOODS = ["happy", "study", "gym", "late_night"];
const WEATHERS = ["hot", "cold", "rainy", "any"];

const OwnerDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyRestaurant);
  const [editingId, setEditingId] = useState(null);

  const [activeRestaurant, setActiveRestaurant] = useState(null); // for menu/orders panel
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("menu");
  const [foodForm, setFoodForm] = useState(emptyFood);
  const [editingFoodId, setEditingFoodId] = useState(null);

  const loadRestaurants = async () => {
    setLoading(true);
    try {
      const res = await getMyRestaurantsApi();
      setRestaurants(res.data.restaurants);
    } catch {
      toast.error("Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRestaurants(); }, []);

  const handleSaveRestaurant = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      cuisines: form.cuisines.split(",").map((s) => s.trim()).filter(Boolean),
      categories: form.categories.split(",").map((s) => s.trim()).filter(Boolean),
      avgCostForTwo: Number(form.avgCostForTwo),
      deliveryTimeMinutes: Number(form.deliveryTimeMinutes),
    };
    try {
      if (editingId) {
        await updateRestaurantApi(editingId, payload);
        toast.success("Restaurant updated");
      } else {
        await createRestaurantApi(payload);
        toast.success("Restaurant created");
      }
      setForm(emptyRestaurant);
      setEditingId(null);
      setShowForm(false);
      loadRestaurants();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save");
    }
  };

  const editRestaurant = (r) => {
    setForm({
      name: r.name, description: r.description, image: r.image, address: r.address, city: r.city,
      cuisines: r.cuisines.join(", "), categories: r.categories.join(", "),
      priceRange: r.priceRange, avgCostForTwo: r.avgCostForTwo, deliveryTimeMinutes: r.deliveryTimeMinutes,
    });
    setEditingId(r._id);
    setShowForm(true);
  };

  const deleteRestaurant = async (id) => {
    if (!confirm("Delete this restaurant and all its menu items?")) return;
    try {
      await deleteRestaurantApi(id);
      toast.success("Deleted");
      loadRestaurants();
      if (activeRestaurant?._id === id) setActiveRestaurant(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  const openPanel = async (r, defaultTab = "menu") => {
    setActiveRestaurant(r);
    setTab(defaultTab);
    const res = await getRestaurantByIdApi(r._id);
    setMenu(res.data.menu);
    const ordersRes = await getRestaurantOrdersApi(r._id);
    setOrders(ordersRes.data.orders);
  };

  const handleSaveFood = async (e) => {
    e.preventDefault();
    const payload = {
      ...foodForm,
      restaurant: activeRestaurant._id,
      price: Number(foodForm.price),
      calories: Number(foodForm.calories) || 0,
      healthScore: Number(foodForm.healthScore),
    };
    try {
      if (editingFoodId) {
        await updateFoodItemApi(editingFoodId, payload);
        toast.success("Item updated");
      } else {
        await addFoodItemApi(payload);
        toast.success("Item added");
      }
      setFoodForm(emptyFood);
      setEditingFoodId(null);
      const res = await getRestaurantByIdApi(activeRestaurant._id);
      setMenu(res.data.menu);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save item");
    }
  };

  const editFood = (item) => {
    setFoodForm({
      name: item.name, description: item.description, image: item.image, price: item.price,
      category: item.category, cuisine: item.cuisine, isVeg: item.isVeg, calories: item.calories,
      healthScore: item.healthScore, moodTags: item.moodTags || [], weatherTags: item.weatherTags || ["any"],
    });
    setEditingFoodId(item._id);
  };

  const deleteFood = async (id) => {
    if (!confirm("Delete this menu item?")) return;
    try {
      await deleteFoodItemApi(id);
      toast.success("Item deleted");
      setMenu((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  const toggleMood = (mood) => {
    setFoodForm((f) => ({
      ...f,
      moodTags: f.moodTags.includes(mood) ? f.moodTags.filter((m) => m !== mood) : [...f.moodTags, mood],
    }));
  };

  const changeOrderStatus = async (orderId, status) => {
    try {
      await updateOrderStatusApi(orderId, status);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status } : o)));
      toast.success("Order status updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Owner Dashboard</h1>
        <Button onClick={() => { setShowForm((s) => !s); setEditingId(null); setForm(emptyRestaurant); }}>
          <Plus size={16} /> New Restaurant
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSaveRestaurant} className="mb-6 rounded-2xl bg-white p-5 shadow-card">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="City" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <Input label="Address" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <Input label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            <Input label="Cuisines (comma-separated)" value={form.cuisines} onChange={(e) => setForm({ ...form, cuisines: e.target.value })} />
            <Input label="Categories (comma-separated)" value={form.categories} onChange={(e) => setForm({ ...form, categories: e.target.value })} />
            <Input label="Avg Cost for Two" type="number" value={form.avgCostForTwo} onChange={(e) => setForm({ ...form, avgCostForTwo: e.target.value })} />
            <Input label="Delivery Time (min)" type="number" value={form.deliveryTimeMinutes} onChange={(e) => setForm({ ...form, deliveryTimeMinutes: e.target.value })} />
          </div>
          <Input label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button type="submit">{editingId ? "Update" : "Create"} Restaurant</Button>
        </form>
      )}

      <div className="space-y-3">
        {restaurants.map((r) => (
          <div key={r._id} className="rounded-xl bg-white p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-800">{r.name}</p>
                <p className="text-sm text-gray-500">{r.city} · ⭐ {r.rating?.toFixed(1) || "New"}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => editRestaurant(r)} className="text-gray-500 hover:text-brand-500"><Pencil size={16} /></button>
                <button onClick={() => deleteRestaurant(r._id)} className="text-gray-500 hover:text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" onClick={() => openPanel(r, "menu")}>Manage Menu</Button>
              <Button variant="outline" onClick={() => openPanel(r, "orders")}>View Orders</Button>
            </div>
          </div>
        ))}
        {restaurants.length === 0 && <p className="text-gray-500">No restaurants yet. Create one above.</p>}
      </div>

      {activeRestaurant && (
        <div className="mt-8 rounded-2xl bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">{activeRestaurant.name}</h2>
            <div className="flex gap-2 text-sm">
              <button onClick={() => setTab("menu")} className={`rounded px-3 py-1 ${tab === "menu" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Menu</button>
              <button onClick={() => setTab("orders")} className={`rounded px-3 py-1 ${tab === "orders" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Orders</button>
            </div>
          </div>

          {tab === "menu" && (
            <>
              <form onSubmit={handleSaveFood} className="mb-5 rounded-xl bg-gray-50 p-4">
                <div className="grid grid-cols-2 gap-3">
                  <Input label="Item Name" required value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} />
                  <Input label="Price (₹)" type="number" required value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} />
                  <Input label="Category" value={foodForm.category} onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })} />
                  <Input label="Cuisine" value={foodForm.cuisine} onChange={(e) => setFoodForm({ ...foodForm, cuisine: e.target.value })} />
                  <Input label="Image URL" value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} />
                  <Input label="Calories" type="number" value={foodForm.calories} onChange={(e) => setFoodForm({ ...foodForm, calories: e.target.value })} />
                  <Input label="Health Score (0-100)" type="number" min={0} max={100} value={foodForm.healthScore} onChange={(e) => setFoodForm({ ...foodForm, healthScore: e.target.value })} />
                </div>
                <Input label="Description" value={foodForm.description} onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })} />

                <div className="mb-3 flex items-center gap-2">
                  <input type="checkbox" checked={foodForm.isVeg} onChange={(e) => setFoodForm({ ...foodForm, isVeg: e.target.checked })} />
                  <span className="text-sm text-gray-700">Vegetarian</span>
                </div>

                <div className="mb-3">
                  <p className="mb-1 text-sm font-medium text-gray-700">Mood Tags</p>
                  <div className="flex gap-2">
                    {MOODS.map((m) => (
                      <button type="button" key={m} onClick={() => toggleMood(m)}
                        className={`rounded-full px-3 py-1 text-xs capitalize ${foodForm.moodTags.includes(m) ? "bg-brand-500 text-white" : "bg-gray-200 text-gray-600"}`}>
                        {m.replace("_", " ")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <p className="mb-1 text-sm font-medium text-gray-700">Weather Tags</p>
                  <select
                    multiple
                    value={foodForm.weatherTags}
                    onChange={(e) => setFoodForm({ ...foodForm, weatherTags: Array.from(e.target.selectedOptions, (o) => o.value) })}
                    className="rounded-lg border border-gray-300 px-2 py-1 text-sm"
                  >
                    {WEATHERS.map((w) => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>

                <Button type="submit">{editingFoodId ? "Update" : "Add"} Item</Button>
                {editingFoodId && (
                  <Button type="button" variant="ghost" onClick={() => { setEditingFoodId(null); setFoodForm(emptyFood); }}>Cancel</Button>
                )}
              </form>

              <div className="space-y-2">
                {menu.map((item) => (
                  <div key={item._id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-semibold text-gray-800">{item.name} · ₹{item.price}</p>
                      <p className="text-xs text-gray-500">{item.category} · Health {item.healthScore}/100 · {item.calories} kcal</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => editFood(item)} className="text-gray-500 hover:text-brand-500"><Pencil size={15} /></button>
                      <button onClick={() => deleteFood(item._id)} className="text-gray-500 hover:text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </div>
                ))}
                {menu.length === 0 && <p className="text-sm text-gray-500">No menu items yet.</p>}
              </div>
            </>
          )}

          {tab === "orders" && (
            <div className="space-y-2">
              {orders.map((o) => (
                <div key={o._id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-800">{o.user?.name} · ₹{o.totalAmount}</p>
                    <select
                      value={o.status}
                      onChange={(e) => changeOrderStatus(o._id, e.target.value)}
                      className="rounded border border-gray-300 px-2 py-1 text-xs capitalize"
                    >
                      {["placed", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"].map((s) => (
                        <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                      ))}
                    </select>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{o.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}</p>
                </div>
              ))}
              {orders.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
