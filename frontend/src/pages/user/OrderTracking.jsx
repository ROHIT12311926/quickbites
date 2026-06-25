import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, Circle } from "lucide-react";
import toast from "react-hot-toast";
import { getOrderByIdApi } from "../../api/resources";
import { Spinner } from "../../components/common/UI";

const STAGES = ["placed", "confirmed", "preparing", "out_for_delivery", "delivered"];

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = () => {
    getOrderByIdApi(id)
      .then((res) => setOrder(res.data.order))
      .catch(() => toast.error("Failed to load order"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 8000); // poll for live tracking
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><Spinner size={32} /></div>;
  if (!order) return <p className="py-20 text-center text-gray-500">Order not found.</p>;

  const currentIdx = STAGES.indexOf(order.status);
  const cancelled = order.status === "cancelled";

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-1 text-2xl font-bold text-gray-800">Order Tracking</h1>
      <p className="mb-6 text-sm text-gray-500">{order.restaurant?.name}</p>

      {cancelled ? (
        <div className="rounded-xl bg-red-50 p-4 text-red-600 font-semibold">This order was cancelled.</div>
      ) : (
        <div className="rounded-2xl bg-white p-6 shadow-card">
          {STAGES.map((stage, idx) => (
            <div key={stage} className="flex items-start gap-3 pb-6 last:pb-0">
              <div className="flex flex-col items-center">
                {idx <= currentIdx ? (
                  <CheckCircle2 className="text-brand-500" size={22} />
                ) : (
                  <Circle className="text-gray-300" size={22} />
                )}
                {idx < STAGES.length - 1 && (
                  <div className={`h-10 w-0.5 ${idx < currentIdx ? "bg-brand-500" : "bg-gray-200"}`} />
                )}
              </div>
              <div>
                <p className={`font-semibold capitalize ${idx <= currentIdx ? "text-gray-800" : "text-gray-400"}`}>
                  {stage.replace(/_/g, " ")}
                </p>
                {idx === currentIdx && <p className="text-xs text-brand-500">Current status</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-card">
        <h2 className="mb-2 font-semibold text-gray-700">Order Items</h2>
        {order.items.map((it, i) => (
          <div key={i} className="flex justify-between text-sm text-gray-600">
            <span>{it.name} x {it.quantity}</span>
            <span>₹{it.price * it.quantity}</span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t pt-2 font-bold text-gray-800">
          <span>Total</span>
          <span>₹{order.totalAmount}</span>
        </div>
        <p className="mt-2 text-xs text-gray-400">Delivery to: {order.deliveryAddress}</p>
      </div>
    </div>
  );
};

export default OrderTracking;
