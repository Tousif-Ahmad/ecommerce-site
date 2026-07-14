import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <h1 className="text-2xl font-semibold text-ink mb-2">Create an account</h1>
      <p className="text-stone-500 text-sm mb-8">Join Meridian in a few seconds.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text" placeholder="Full name" required
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
        />
        <input
          type="email" placeholder="Email" required
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
        />
        <input
          type="password" placeholder="Password (min 6 characters)" required minLength={6}
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full text-sm px-4 py-2.5 border border-stone-300 rounded-sm focus:outline-none focus:border-ink"
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit" disabled={loading}
          className="w-full bg-ink text-white text-sm px-6 py-3 rounded-full hover:bg-stone-800 transition-colors disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="text-sm text-stone-500 mt-6">
        Already have an account? <Link to="/login" className="text-ink underline">Log in</Link>
      </p>
    </div>
  );
}
