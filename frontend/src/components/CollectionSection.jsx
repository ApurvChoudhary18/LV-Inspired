// src/components/CollectionSection.jsx
import React from "react";
import { Link } from "react-router-dom";
import { collections as mockCollections } from "../data/mock";

/**
 * CollectionSection - shows Shop by Category
 * - Uses collections from data/mock.js (the same mock you already have).
 * - Ensures container centering and consistent images.
 */

export default function CollectionSection() {
  // fallback if mockCollections is empty
  const defaults = [
    {
      id: "def-1",
      name: "New Arrivals",
      slug: "new-arrivals",
      image:
        "https://images.unsplash.com/photo-1589642380614-4a8c2147b857?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "def-2",
      name: "Sunglasses",
      slug: "sunglasses",
      image:
        "https://images.unsplash.com/photo-1639762485055-1565f145bf2d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: "def-3",
      name: "Eyeglasses",
      slug: "eyeglasses",
      image:
        "https://images.unsplash.com/photo-1591843336300-89d113fcacd8?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  // normalize both shapes (some older code might export title,slug,image)
  const displayCollections =
    Array.isArray(mockCollections) && mockCollections.length > 0
      ? mockCollections.map((c) => ({
          id: c.id ?? c.slug ?? c.name,
          name: c.name ?? c.title ?? "Collection",
          slug: c.slug ?? (c.name ? c.name.toLowerCase().replace(/\s+/g, "-") : "collection"),
          image: c.image ?? c.mainImage ?? defaults[0].image,
          description: c.description ?? "",
        }))
      : defaults;

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-light text-center mb-12">Shop by Category</h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {displayCollections.map((col) => (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="group block rounded-lg overflow-hidden shadow-sm hover:shadow-md transition transform"
            >
              <div className="w-full h-72 bg-gray-100 overflow-hidden">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-medium">{col.name}</h3>
                {col.description && <p className="text-gray-600 mt-2">{col.description}</p>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
