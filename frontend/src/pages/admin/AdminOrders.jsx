import React, { useEffect, useState } from "react";
import api from "../../api/axios.js";

const STATUS_OPTIONS = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (err) {
      setError("Could not load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
    } catch (err) {
      setError("Could not update order status.");
    }
  };

  if (loading) return <p className="text-stone-400 text-sm">Loading…</p>;
  if (error) return <p className="text-red-600 text-sm">{error}</p>;

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <p className="text-stone-400 text-sm">No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="border border-stone-200 rounded-sm p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <span className="text-xs text-stone-400 block">Order #{order._id.slice(-8)}</span>
                <span className="text-sm text-ink">{order.user?.name} — {order.user?.email}</span>
              </div>
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                className="text-xs border border-stone-300 rounded-full px-3 py-1.5"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1 mb-3">
              {order.items.map((item, i) => (
                <p key={i} className="text-sm text-stone-600">{item.name} × {item.quantity}</p>
              ))}
            </div>
            <div className="flex justify-between text-sm font-medium text-ink border-t border-stone-100 pt-3">
              <span>{order.shippingAddress?.city}, {new Date(order.createdAt).toLocaleDateString()}</span>
              <span>Rs {order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
