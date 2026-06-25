import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getMyOrdersApi } from "../../api/resources";
import { Spinner } from "../../components/common/UI";

const statusColor = {
  placed: "bg-gray-100 text-gray-700",
  confirmed: "bg-blue-100 text-blue-700",
  preparing: "bg-yellow-100 text-yellow-700",
  out_for_delivery: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrdersApi()
      .then((res) => setOrders(res.data.orders))
      .catch(() => toast.error("Failed to load orders"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Your Orders</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Link
              key={o._id}
              to={`/orders/${o._id}`}
              className="block rounded-xl bg-white p-4 shadow-card hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold text-gray-800">{o.restaurant?.name}</p>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusColor[o.status]}`}>
                  {o.status.replace(/_/g, " ")}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">{o.items.length} items · ₹{o.totalAmount}</p>
              <p className="mt-1 text-xs text-gray-400">{new Date(o.createdAt).toLocaleString()}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
