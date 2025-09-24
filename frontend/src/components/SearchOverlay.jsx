// frontend/src/components/SearchOverlay.jsx
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { featuredProducts } from "../data/mock";
import { Link } from "react-router-dom";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  const results = featuredProducts.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center pt-32">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Search input */}
        <input
          type="text"
          placeholder="Search for products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          className="w-full border-b border-gray-300 focus:outline-none focus:border-black text-lg p-2 mb-6"
        />

        {/* Results */}
        <div className="space-y-4 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
            <p className="text-gray-500">No results found.</p>
          ) : (
            results.map((p) => (
              <Link
                to={`/products/${p.id}`}
                key={p.id}
                onClick={onClose}
                className="flex items-center gap-4 p-2 rounded-md hover:bg-gray-100"
              >
                <img
                  src={p.mainImage}
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm text-gray-500">{p.collection}</div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
