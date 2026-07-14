import React, { useEffect, useState } from "react";
import api from "../../api/axios.js";

const EMPTY_FORM = { name: "", description: "", price: "", category: "", image: "", stock: "" };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (err) {
      setError("Could not load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product.");
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock,
    });
    setEditingId(product._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      setError("Could not delete product.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
      <form onSubmit={handleSubmit} className="space-y-3 bg-stone-50 border border-stone-200 rounded-sm p-5 h-fit">
        <h2 className="text-sm font-medium text-ink mb-2">
          {editingId ? "Edit product" : "Add new product"}
        </h2>
        <input name="name" placeholder="Name" required value={form.name} onChange={handleChange}
          className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />
        <textarea name="description" placeholder="Description" required value={form.description} onChange={handleChange}
          rows={3} className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input name="price" type="number" placeholder="Price" required value={form.price} onChange={handleChange}
            className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />
          <input name="stock" type="number" placeholder="Stock" required value={form.stock} onChange={handleChange}
            className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />
        </div>
        <input name="category" placeholder="Category" required value={form.category} onChange={handleChange}
          className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />
        <input name="image" placeholder="Image URL" required value={form.image} onChange={handleChange}
          className="w-full text-sm px-3 py-2 border border-stone-300 rounded-sm" />

        {error && <p className="text-red-600 text-xs">{error}</p>}

        <div className="flex gap-2">
          <button type="submit" className="flex-1 bg-ink text-white text-sm px-4 py-2 rounded-full">
            {editingId ? "Save changes" : "Add product"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-sm px-4 py-2 border border-stone-300 rounded-full">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div>
        {loading ? (
          <p className="text-stone-400 text-sm">Loading…</p>
        ) : (
          <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
            {products.map((p) => (
              <div key={p._id} className="flex items-center gap-4 py-4">
                <img src={p.image} alt={p.name} className="w-14 h-14 object-cover rounded-sm bg-stone-100" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-stone-500">{p.category} · Rs {p.price.toLocaleString()} · {p.stock} in stock</p>
                </div>
                <button onClick={() => handleEdit(p)} className="text-xs text-stone-500 hover:text-ink underline">
                  Edit
                </button>
                <button onClick={() => handleDelete(p._id)} className="text-xs text-red-500 hover:text-red-700 underline">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
