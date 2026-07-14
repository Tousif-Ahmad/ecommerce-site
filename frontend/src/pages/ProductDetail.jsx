import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError("Product not found.");
      }
    };
    fetchProduct();
  }, [id]);

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <p className="text-stone-500">{error}</p>
        <button onClick={() => navigate("/")} className="mt-4 text-sm underline">
          Back to shop
        </button>
      </div>
    );
  }

  if (!product) {
    return <div className="max-w-4xl mx-auto px-6 py-16 text-stone-400 text-sm">Loading…</div>;
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <button onClick={() => navigate(-1)} className="text-sm text-stone-500 hover:text-ink mb-8">
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="aspect-square bg-stone-100 rounded-sm overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-xs uppercase tracking-wide text-stone-400">{product.category}</span>
          <h1 className="text-2xl font-semibold text-ink mt-1 mb-3">{product.name}</h1>
          <p className="text-xl text-stone-800 mb-6">Rs {product.price.toLocaleString()}</p>
          <p className="text-stone-600 leading-relaxed mb-8">{product.description}</p>

          {product.stock === 0 ? (
            <p className="text-red-600 text-sm font-medium">Out of stock</p>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-6">
                <label className="text-sm text-stone-500">Quantity</label>
                <div className="flex items-center border border-stone-300 rounded-full">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 text-stone-600"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 text-stone-600"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-stone-400">{product.stock} in stock</span>
              </div>

              <button
                onClick={handleAdd}
                className="bg-ink text-white text-sm px-6 py-3 rounded-full hover:bg-stone-800 transition-colors"
              >
                {added ? "Added ✓" : "Add to cart"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
