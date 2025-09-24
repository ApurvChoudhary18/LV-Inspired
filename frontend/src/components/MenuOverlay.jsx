// src/components/MenuOverlay.jsx
import React from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export default function MenuOverlay({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 transition-transform duration-300 ease-in-out ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div className="relative w-80 max-w-xs h-full bg-gray-100 shadow-xl p-8 flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 transition"
        >
          <X className="w-6 h-6 text-gray-800" />
        </button>

        {/* Logo / Title */}
        <div className="mb-10">
          <h2 className="text-2xl font-light tracking-widest text-gray-900">
            GCG EYEWEAR
          </h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col space-y-6 text-lg font-medium text-gray-800">
          <Link
            to="/"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            Home
          </Link>
          <Link
            to="/collections/sunglasses"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            Sunglasses
          </Link>
          <Link
            to="/collections/eyewear"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            Eyewear
          </Link>
          <Link
            to="/collections/new-arrivals"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            New Arrivals
          </Link>
          <Link
            to="/collections/heritage"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            Heritage
          </Link>
          <Link
            to="/collections/featured"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            Featured
          </Link>
          <Link
            to="/about"
            onClick={onClose}
            className="hover:text-black hover:pl-2 transition-all duration-200"
          >
            About
          </Link>
        </nav>

        {/* Footer (Optional Links / Policies) */}
        <div className="mt-auto pt-8 border-t border-gray-300 text-sm text-gray-500 space-y-2">
          <Link to="/help" onClick={onClose} className="block hover:text-gray-700">
            Help / Support
          </Link>
          <Link to="/policies" onClick={onClose} className="block hover:text-gray-700">
            Policies
          </Link>
        </div>
      </div>
    </div>
  );
}
