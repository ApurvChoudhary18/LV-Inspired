import React from "react";
import { navigationItems } from "../data/mock";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-4">GCG Eyewear</h3>
          <p className="text-gray-400 text-sm">
            Luxury crafted for visionaries. Handcrafted eyewear made in Italy.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="text-gray-400 hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <p className="text-gray-400 text-sm">support@gcg.com</p>
          <p className="text-gray-400 text-sm">+39 123 456 789</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <p className="text-gray-400 text-sm">Instagram • Facebook • Twitter</p>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-12">
        © {new Date().getFullYear()} GCG Eyewear. All rights reserved.
      </div>
    </footer>
  );
}
