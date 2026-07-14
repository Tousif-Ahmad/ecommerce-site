import React, { useEffect, useState } from "react";
import api from "../api/axios.js";
import ProductCard from "../components/ProductCard.jsx";

const CATEGORIES = ["All", "Bags", "Accessories", "Electronics", "Home", "Clothing"];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const params = {};
        if (category !== "All") params.category = category;
        if (search.trim()) params.search = search.trim();
        const { data } = await api.get("/products", { params });
        setProducts(data);
      } catch (err) {
        setError("Couldn't load products. Is the backend server running?");
      } finally {
        setLoading(false);
      }
    };
    const timeout = setTimeout(fetchProducts, 250);
    return () => clearTimeout(timeout);
  }, [category, search]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold text-ink mb-2">Everyday goods, considered.</h1>
        <p className="text-stone-500 text-sm">A small catalogue of things worth keeping.</p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                category === cat
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-stone-600 border-stone-300 hover:border-stone-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="w-full sm:w-64 text-sm px-4 py-2 rounded-full border border-stone-300 focus:outline-none focus:border-ink"
        />
      </div>

      {error && <p className="text-red-600 text-sm mb-6">{error}</p>}

      {loading ? (
        <p className="text-stone-400 text-sm">Loading products…</p>
      ) : products.length === 0 ? (
        <p className="text-stone-400 text-sm">No products match your search.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
