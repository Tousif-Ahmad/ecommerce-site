import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="border-b border-stone-200 bg-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold tracking-tight text-ink">
          MERIDIAN
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link to="/" className="text-stone-600 hover:text-ink">Shop</Link>

          {user?.role === "admin" && (
            <Link to="/admin" className="text-stone-600 hover:text-ink">Admin</Link>
          )}

          {user && user.role !== "admin" && (
            <Link to="/my-orders" className="text-stone-600 hover:text-ink">My Orders</Link>
          )}

          <Link to="/cart" className="relative text-stone-600 hover:text-ink">
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-ink text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <button onClick={handleLogout} className="text-stone-600 hover:text-ink">
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-stone-600 hover:text-ink">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
