import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-6 text-2xl">
        ✓
      </div>
      <h1 className="text-2xl font-semibold text-ink mb-2">Order placed</h1>
      <p className="text-stone-500 mb-1">Thanks — your order has been received.</p>
      {orderId && <p className="text-xs text-stone-400 mb-8">Order ID: {orderId}</p>}
      <div className="flex justify-center gap-4 mt-6">
        <Link to="/my-orders" className="text-sm underline text-ink">View my orders</Link>
        <Link to="/" className="text-sm underline text-ink">Continue shopping</Link>
      </div>
    </div>
  );
}
