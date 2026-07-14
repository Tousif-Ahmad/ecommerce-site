import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-stone-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-sm underline text-ink">Continue shopping</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) return navigate("/login");
    navigate("/checkout");
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-ink mb-8">Your cart</h1>

      <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
        {items.map((item) => (
          <div key={item.product} className="flex items-center gap-4 py-5">
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm bg-stone-100" />
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{item.name}</p>
              <p className="text-sm text-stone-500">Rs {item.price.toLocaleString()}</p>
            </div>
            <div className="flex items-center border border-stone-300 rounded-full">
              <button
                onClick={() => updateQuantity(item.product, item.quantity - 1)}
                className="w-7 h-7 text-stone-600"
              >
                −
              </button>
              <span className="w-7 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product, item.quantity + 1)}
                className="w-7 h-7 text-stone-600"
              >
                +
              </button>
            </div>
            <p className="text-sm text-stone-800 w-20 text-right">
              Rs {(item.price * item.quantity).toLocaleString()}
            </p>
            <button
              onClick={() => removeFromCart(item.product)}
              className="text-stone-400 hover:text-red-600 text-sm"
              aria-label="Remove item"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8">
        <span className="text-stone-500 text-sm">Total</span>
        <span className="text-xl font-semibold text-ink">Rs {totalPrice.toLocaleString()}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full mt-6 bg-ink text-white text-sm px-6 py-3 rounded-full hover:bg-stone-800 transition-colors"
      >
        Proceed to checkout
      </button>
    </div>
  );
}
