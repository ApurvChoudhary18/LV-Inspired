import React from "react";
import { useParams, Link } from "react-router-dom";
import { featuredProducts } from "../data/mock";
import { ChevronLeft } from "lucide-react";
import { useCart } from "../contexts/CartContext"; // ensure this path exists

const formatPrice = (price) => {
  return `€${price.toLocaleString()}`;
};

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // find product by id (id in mock are numbers)
  const product = featuredProducts.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="min-h-screen pt-28 text-center">
        <h2 className="text-3xl font-light mb-4">Product not found</h2>
        <p className="mb-6">The product you are looking for does not exist.</p>
        <Link to="/collections" className="underline">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to={`/collections/${(product.type || "new-arrivals").toLowerCase()}`}
            className="inline-flex items-center text-gray-600 hover:text-black"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <img
              src={product.mainImage}
              alt={product.name}
              className="w-full h-[540px] object-cover rounded-lg shadow-sm mb-6"
            />

            {product.galleryImages && product.galleryImages.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {product.galleryImages.map((g, i) => (
                  <img
                    key={i}
                    src={g}
                    alt={`${product.name} ${i}`}
                    className="w-full h-28 object-cover rounded-md"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 className="text-4xl font-light mb-4">{product.name}</h1>
            <div className="text-sm text-gray-500 uppercase mb-6">
              {product.collection} • {product.type}
            </div>

            <div className="mb-6">
              <div className="text-2xl font-medium text-black">
                {formatPrice(product.price)}
              </div>
              {product.originalPrice && (
                <div className="text-sm text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </div>
              )}
            </div>

            <p className="text-gray-700 mb-6">{product.shortDescription}</p>

            <div className="prose prose-sm text-gray-600 mb-8">
              <p>{product.fullDescription}</p>
            </div>

            <div className="space-y-2 mb-8">
              <p><strong>Frame Color:</strong> {product.frameColor}</p>
              <p><strong>Lens Color:</strong> {product.lensColor}</p>
              <p><strong>Materials:</strong> {product.materials}</p>
              <p><strong>Made In:</strong> {product.madeIn}</p>
              {product.isLimitedEdition && (
                <p className="text-red-500 font-medium">Limited Edition</p>
              )}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => addToCart(product)}
                className="px-8 py-4 bg-black text-white rounded-md hover:opacity-90"
              >
                Add to Cart
              </button>

              {/* Optional: Buy Now placeholder */}
              <button className="px-8 py-4 border rounded-md hover:bg-gray-50">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
