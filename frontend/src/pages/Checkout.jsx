import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import api from "../api/axios.js";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", address: "", city: "", postalCode: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const orderItems = items.map((i) => ({
        product: i.product,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
      }));

      const { data } = await api.post("/orders", {
        items: orderItems,
        shippingAddress: form,
        paymentMethod: "Cash on Delivery",
      });

      clearCart();
      navigate("/order-success", { state: { orderId: data._id } });
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center text-stone-500">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-ink mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-stone-500 block mb-1">Full name</label>
            <input
              name="fullName" required value={form.fullName} onChange={handleChange}
              className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div>
            <label className="text-sm text-stone-500 block mb-1">Address</label>
            <input
              name="address" required value={form.address} onChange={handleChange}
              className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-stone-500 block mb-1">City</label>
              <input
                name="city" required value={form.city} onChange={handleChange}
                className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="text-sm text-stone-500 block mb-1">Postal code</label>
              <input
                name="postalCode" required value={form.postalCode} onChange={handleChange}
                className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
              />
            </div>
          </div>
          <div>
            <label className="text-sm text-stone-500 block mb-1">Phone</label>
            <input
              name="phone" required value={form.phone} onChange={handleChange}
              className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-white text-sm px-6 py-3 rounded-full hover:bg-stone-800 transition-colors disabled:opacity-60"
          >
            {loading ? "Placing order…" : "Place order — Cash on Delivery"}
          </button>
        </form>

        <div className="bg-stone-50 border border-stone-200 rounded-sm p-6 h-fit">
          <h2 className="text-sm font-medium text-ink mb-4">Order summary</h2>
          <div className="space-y-2 mb-4">
            {items.map((i) => (
              <div key={i.product} className="flex justify-between text-sm text-stone-600">
                <span>{i.name} × {i.quantity}</span>
                <span>Rs {(i.price * i.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-200 pt-4 flex justify-between text-sm font-medium text-ink">
            <span>Total</span>
            <span>Rs {totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
