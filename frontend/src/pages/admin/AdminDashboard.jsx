import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getAllUsersApi, updateUserRoleApi, toggleBlockUserApi, deleteUserApi,
  adminGetRestaurantsApi, toggleApproveRestaurantApi, getAnalyticsApi,
} from "../../api/resources";
import { Spinner } from "../../components/common/UI";
import { Trash2, ShieldCheck, ShieldOff } from "lucide-react";

const AdminDashboard = () => {
  const [tab, setTab] = useState("analytics");
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [u, r, a] = await Promise.all([getAllUsersApi(), adminGetRestaurantsApi(), getAnalyticsApi()]);
      setUsers(u.data.users);
      setRestaurants(r.data.restaurants);
      setAnalytics(a.data.analytics);
    } catch {
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const changeRole = async (id, role) => {
    try {
      await updateUserRoleApi(id, role);
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
      toast.success("Role updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const toggleBlock = async (id) => {
    try {
      const res = await toggleBlockUserApi(id);
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, isBlocked: res.data.user.isBlocked } : u)));
      toast.success("Updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const removeUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    try {
      await deleteUserApi(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast.success("User deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  const toggleApprove = async (id) => {
    try {
      const res = await toggleApproveRestaurantApi(id);
      setRestaurants((prev) => prev.map((r) => (r._id === id ? res.data.restaurant : r)));
      toast.success("Updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed");
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Admin Dashboard</h1>

      <div className="mb-5 flex gap-2 text-sm">
        {["analytics", "users", "restaurants"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 font-medium capitalize ${tab === t ? "bg-brand-500 text-white" : "bg-gray-100 text-gray-600"}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === "analytics" && analytics && (
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              ["Total Users", analytics.totalUsers],
              ["Restaurant Owners", analytics.totalOwners],
              ["Restaurants", analytics.totalRestaurants],
              ["Total Orders", analytics.totalOrders],
              ["Total Reviews", analytics.totalReviews],
              ["Total Revenue", `₹${analytics.totalRevenue}`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white p-4 shadow-card">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
            <h3 className="mb-2 font-semibold text-gray-700">Top Restaurants</h3>
            {analytics.topRestaurants.map((r) => (
              <div key={r.name} className="flex justify-between border-b py-2 text-sm last:border-0">
                <span>{r.name}</span>
                <span>{r.orderCount} orders · ₹{r.revenue}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-white p-4 shadow-card">
            <h3 className="mb-2 font-semibold text-gray-700">Recent Orders</h3>
            {analytics.recentOrders.map((o) => (
              <div key={o._id} className="flex justify-between border-b py-2 text-sm last:border-0">
                <span>{o.user?.name} → {o.restaurant?.name}</span>
                <span className="capitalize">{o.status} · ₹{o.totalAmount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "users" && (
        <div className="space-y-2">
          {users.map((u) => (
            <div key={u._id} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-card">
              <div>
                <p className="font-semibold text-gray-800">{u.name} {u.isBlocked && <span className="text-xs text-red-500">(blocked)</span>}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <select value={u.role} onChange={(e) => changeRole(u._id, e.target.value)} className="rounded border border-gray-300 px-2 py-1 text-xs">
                  <option value="user">user</option>
                  <option value="owner">owner</option>
                  <option value="admin">admin</option>
                </select>
                <button onClick={() => toggleBlock(u._id)} className="text-gray-500 hover:text-yellow-600">
                  {u.isBlocked ? <ShieldOff size={16} /> : <ShieldCheck size={16} />}
                </button>
                <button onClick={() => removeUser(u._id)} className="text-gray-500 hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "restaurants" && (
        <div className="space-y-2">
          {restaurants.map((r) => (
            <div key={r._id} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-card">
              <div>
                <p className="font-semibold text-gray-800">{r.name}</p>
                <p className="text-sm text-gray-500">{r.city} · Owner: {r.owner?.name}</p>
              </div>
              <button
                onClick={() => toggleApprove(r._id)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${r.isApproved ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                {r.isApproved ? "Approved" : "Unapproved"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
