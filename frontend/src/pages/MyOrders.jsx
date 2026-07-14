import React, { useEffect, useState } from "react";
import api from "../api/axios.js";

const STATUS_STYLES = {
  pending: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/my-orders");
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="max-w-4xl mx-auto px-6 py-10 text-stone-400 text-sm">Loading…</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-ink mb-8">My orders</h1>

      {orders.length === 0 ? (
        <p className="text-stone-400 text-sm">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="border border-stone-200 rounded-sm p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs text-stone-400">Order #{order._id.slice(-8)}</span>
                <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <div className="space-y-1 mb-3">
                {order.items.map((item, i) => (
                  <p key={i} className="text-sm text-stone-600">
                    {item.name} × {item.quantity}
                  </p>
                ))}
              </div>
              <div className="flex justify-between text-sm font-medium text-ink border-t border-stone-100 pt-3">
                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                <span>Rs {order.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
