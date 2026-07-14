import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      navigate(data.role === "admin" ? "/admin" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <h1 className="text-2xl font-semibold text-ink mb-2">Welcome back</h1>
      <p className="text-stone-500 text-sm mb-8">Log in to your Meridian account.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email" placeholder="Email" required
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
        />
        <input
          type="password" placeholder="Password" required
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit" disabled={loading}
          className="w-full bg-ink text-white text-sm px-6 py-3 rounded-full hover:bg-stone-800 transition-colors disabled:opacity-60"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="text-sm text-stone-500 mt-6">
        Don't have an account? <Link to="/register" className="text-ink underline">Sign up</Link>
      </p>
      <p className="text-xs text-stone-400 mt-4">
        Admin demo login: admin@meridian.com / admin123
      </p>
    </div>
  );
}
