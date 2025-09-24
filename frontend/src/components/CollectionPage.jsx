// src/components/CollectionPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { collections, featuredProducts } from "../data/mock";
import { Heart, Eye } from "lucide-react";
import { useCart } from "../contexts/CartContext";

const formatPrice = (price) => `€${price?.toLocaleString?.() ?? price}`;

export default function CollectionPage() {
  const { slug } = useParams();
  const { addToCart } = useCart();

  const collection = collections.find((c) => (c.slug || "").toLowerCase() === (slug || "").toLowerCase());

  if (!collection) {
    return (
      <div className="min-h-screen pt-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center py-24">
          <h2 className="text-4xl font-light mb-6">Collection not found</h2>
          <p className="text-gray-600 mb-8">
            We couldn't find the collection <strong>{slug}</strong>. Try browsing our{" "}
            <Link to="/collections" className="underline">
              collections list
            </Link>
            .
          </p>
        </div>
      </div>
    );
  }

  const lowerSlug = (slug || "").toLowerCase();
  const filteredProducts =
    lowerSlug === "new-arrivals"
      ? featuredProducts
      : featuredProducts.filter((p) => {
          if (!p) return false;
          const checks = [
            p.type?.toLowerCase(),
            p.collection?.toLowerCase(),
            p.name?.toLowerCase(),
          ];
          return checks.some((s) => s && s.includes(lowerSlug));
        });

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">{collection.name}</div>
          <h1 className="text-4xl md:text-5xl font-light mb-4">{collection.name}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">{collection.description}</p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-600">No products found for this collection yet.</p>
          </div>
        ) : (
          // center the grid inside the max container
          <div className="mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm">
                  <Link to={`/products/${product.id}`} className="block relative">
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-white rounded-full shadow-sm">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-white rounded-full shadow-sm">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </Link>

                  <div className="p-6">
                    <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">
                      {product.collection || product.type || ""}
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{product.shortDescription}</p>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-medium">{formatPrice(product.price)}</div>
                        {product.originalPrice && <div className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</div>}
                      </div>

                      <button onClick={() => addToCart(product)} className="px-4 py-2 bg-black text-white rounded-md text-sm hover:opacity-90">
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-16">
          <Link to="/collections" className="inline-block border px-6 py-3">
            Back to all collections
          </Link>
        </div>
      </div>
    </div>
  );
}
