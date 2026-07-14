import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product._id}`}
      className="group block bg-white border border-stone-200 hover:border-stone-400 transition-colors rounded-sm overflow-hidden"
    >
      <div className="aspect-square bg-stone-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <span className="text-xs uppercase tracking-wide text-stone-400">{product.category}</span>
        <h3 className="text-sm font-medium text-ink mt-1 mb-1">{product.name}</h3>
        <p className="text-sm text-stone-700">Rs {product.price.toLocaleString()}</p>
        {product.stock === 0 && (
          <span className="text-xs text-red-600 mt-1 block">Out of stock</span>
        )}
      </div>
    </Link>
  );
}
