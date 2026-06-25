import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Users, Copy } from "lucide-react";
import {
  createGroupCartApi, joinGroupCartApi, getGroupCartApi,
  addItemToGroupCartApi, removeItemFromGroupCartApi, checkoutGroupCartApi,
  getRestaurantsApi, getRestaurantByIdApi,
} from "../../api/resources";
import { Button, Input, Spinner } from "../../components/common/UI";
import { useAuth } from "../../context/AuthContext";

const GroupOrder = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [joinCode, setJoinCode] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadRestaurants = async () => {
    const res = await getRestaurantsApi({});
    setRestaurants(res.data.restaurants);
  };

  const startGroup = async () => {
    if (!selectedRestaurant) {
      toast.error("Pick a restaurant first");
      return;
    }
    setLoading(true);
    try {
      const res = await createGroupCartApi(selectedRestaurant);
      setCart(res.data.cart);
      const menuRes = await getRestaurantByIdApi(selectedRestaurant);
      setMenu(menuRes.data.menu);
      toast.success(`Group cart created! Code: ${res.data.cart.code}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create group cart");
    } finally {
      setLoading(false);
    }
  };

  const joinGroup = async () => {
    if (!joinCode.trim()) return;
    setLoading(true);
    try {
      const res = await joinGroupCartApi(joinCode.trim());
      setCart(res.data.cart);
      const menuRes = await getRestaurantByIdApi(res.data.cart.restaurant._id || res.data.cart.restaurant);
      setMenu(menuRes.data.menu);
      toast.success("Joined group cart!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to join");
    } finally {
      setLoading(false);
    }
  };

  const refreshCart = async (code) => {
    const res = await getGroupCartApi(code);
    setCart(res.data.cart);
  };

  const addItem = async (foodItemId) => {
    try {
      const res = await addItemToGroupCartApi(cart.code, foodItemId, 1);
      setCart(res.data.cart);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add item");
    }
  };

  const removeItem = async (itemId) => {
    try {
      const res = await removeItemFromGroupCartApi(cart.code, itemId);
      setCart(res.data.cart);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove item");
    }
  };

  const checkout = async () => {
    if (!user?.address) {
      toast.error("Set your address in Profile first");
      return;
    }
    setLoading(true);
    try {
      const res = await checkoutGroupCartApi(cart.code, { deliveryAddress: user.address });
      toast.success("Group order placed!");
      navigate(`/orders/${res.data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  const isHost = cart && user && String(cart.host) === String(user.id || user._id);
  const total = cart?.items.reduce((s, i) => s + i.price * i.quantity, 0) || 0;

  if (!cart) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-2 flex items-center gap-2">
          <Users className="text-brand-500" />
          <h1 className="text-2xl font-bold text-gray-800">Smart Group Ordering</h1>
        </div>
        <p className="mb-6 text-sm text-gray-500">Build one cart together with friends, split or pay as host.</p>

        <div className="mb-6 rounded-2xl bg-white p-5 shadow-card">
          <h2 className="mb-3 font-semibold text-gray-700">Start a new group order</h2>
          <Button variant="outline" onClick={loadRestaurants} className="mb-3">Load Restaurants</Button>
          {restaurants.length > 0 && (
            <select
              className="mb-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              value={selectedRestaurant}
              onChange={(e) => setSelectedRestaurant(e.target.value)}
            >
              <option value="">Select a restaurant</option>
              {restaurants.map((r) => <option key={r._id} value={r._id}>{r.name}</option>)}
            </select>
          )}
          <Button onClick={startGroup} loading={loading} className="w-full">Create Group Cart</Button>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-card">
          <h2 className="mb-3 font-semibold text-gray-700">Join an existing group</h2>
          <Input placeholder="Enter join code" value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} />
          <Button onClick={joinGroup} loading={loading} className="w-full">Join Group Cart</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-card">
        <div>
          <p className="text-sm text-gray-500">Join Code</p>
          <p className="flex items-center gap-2 text-xl font-bold text-brand-500">
            {cart.code}
            <button onClick={() => { navigator.clipboard.writeText(cart.code); toast.success("Copied!"); }}>
              <Copy size={16} className="text-gray-400 hover:text-brand-500" />
            </button>
          </p>
        </div>
        <Button variant="ghost" onClick={() => refreshCart(cart.code)}>Refresh</Button>
      </div>

      <div className="mb-4 rounded-2xl bg-white p-4 shadow-card">
        <h3 className="mb-2 font-semibold text-gray-700">Members ({cart.members.length})</h3>
        <div className="flex flex-wrap gap-2">
          {cart.members.map((m) => (
            <span key={m.user} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">{m.name}</span>
          ))}
        </div>
      </div>

      <div className="mb-4 rounded-2xl bg-white p-4 shadow-card">
        <h3 className="mb-2 font-semibold text-gray-700">Menu</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {menu.map((item) => (
            <div key={item._id} className="flex items-center justify-between rounded-lg border p-2 text-sm">
              <span>{item.name} · ₹{item.price}</span>
              <button onClick={() => addItem(item._id)} className="rounded bg-brand-500 px-2 py-1 text-xs font-bold text-white">ADD</button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-card">
        <h3 className="mb-2 font-semibold text-gray-700">Group Cart</h3>
        {cart.items.length === 0 ? (
          <p className="text-sm text-gray-500">No items added yet.</p>
        ) : (
          cart.items.map((it) => (
            <div key={it._id} className="flex items-center justify-between border-b py-2 text-sm last:border-0">
              <span>{it.name} x{it.quantity} <span className="text-xs text-gray-400">(by {it.addedByName})</span></span>
              <div className="flex items-center gap-2">
                <span>₹{it.price * it.quantity}</span>
                <button onClick={() => removeItem(it._id)} className="text-xs text-red-400">remove</button>
              </div>
            </div>
          ))
        )}
        <div className="mt-3 flex justify-between border-t pt-3 font-bold text-gray-800">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {isHost ? (
          <Button onClick={checkout} loading={loading} className="mt-3 w-full">Checkout (Host)</Button>
        ) : (
          <p className="mt-3 text-center text-xs text-gray-400">Only the host can checkout this group order.</p>
        )}
      </div>
    </div>
  );
};

export default GroupOrder;
