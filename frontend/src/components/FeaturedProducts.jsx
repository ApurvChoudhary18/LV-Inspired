// src/components/FeaturedProducts.jsx
import React from "react";
import { Link } from "react-router-dom";
import { featuredProducts } from "../data/mock";
import { useCart } from "../contexts/CartContext";

const formatPrice = (p) => `€${p.toLocaleString()}`;

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-light tracking-wider text-black mb-6">
            Featured Pieces
          </h2>
          <div className="w-24 h-px bg-black mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
            Discover our signature pieces, meticulously crafted to embody the
            perfect fusion of style and sophistication.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Product Image */}
              <Link to={`/products/${product.id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Link>

              {/* Product Details */}
              <div className="p-6 flex flex-col justify-between h-40">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 group-hover:text-black">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500">{product.collection}</p>
                  <p className="mt-2 text-gray-800 font-medium">
                    {formatPrice(product.price)}
                  </p>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 w-full px-4 py-2 text-sm bg-black text-white rounded-md hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
