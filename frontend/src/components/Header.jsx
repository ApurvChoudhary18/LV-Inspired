// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import MenuOverlay from "./MenuOverlay";
import { useCart } from "../contexts/CartContext"; // 👈 yeh add karo

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  // 👇 yahan se cart data
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-lg border-b border-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: menu icon */}
            <div className="flex items-center">
              <button
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className={`p-2 rounded focus:outline-none ${
                  scrolled ? "text-gray-800" : "text-white"
                }`}
                style={{ zIndex: 60 }}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Center: logo */}
            <div className="flex-1 flex justify-center pointer-events-none">
              <Link
                to="/"
                className={`text-xl md:text-3xl tracking-widest font-medium ${
                  scrolled ? "text-black" : "text-white"
                }`}
              >
                GCG EYEWEAR
              </Link>
            </div>

            {/* Right: actions */}
            <div className="flex items-center gap-4 pointer-events-auto">
              <button
                onClick={() => setSearchOpen((s) => !s)}
                className={`p-2 rounded ${
                  scrolled ? "text-gray-800" : "text-white"
                }`}
                aria-label="search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigate("/profile")}
                className={`p-2 rounded ${
                  scrolled ? "text-gray-800" : "text-white"
                }`}
                aria-label="account"
              >
                <User className="w-5 h-5" />
              </button>

              <button
                onClick={() => navigate("/cart")}
                className={`p-2 rounded relative ${
                  scrolled ? "text-gray-800" : "text-white"
                }`}
                aria-label="cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${
                      scrolled ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu overlay */}
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Simple search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-60 flex items-start justify-center pt-28 px-4">
          <div className="w-full max-w-2xl bg-white rounded-md shadow-lg p-4">
            <div className="flex items-center gap-3">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                autoFocus
                placeholder="Search products, collections..."
                className="w-full outline-none text-lg"
              />
              <button onClick={() => setSearchOpen(false)} className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
