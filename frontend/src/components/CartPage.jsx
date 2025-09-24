import React from "react";
import { useCart } from "../contexts/CartContext"; // correct path
import { Link } from "react-router-dom";

const formatPrice = (price) => `€${price.toLocaleString()}`;

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-28 text-center">
        <h2 className="text-3xl font-light mb-6">Your cart is empty</h2>
        <Link to="/collections" className="underline">
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-light mb-10">Shopping Cart</h1>

        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-6 border-b pb-6"
            >
              <img
                src={item.mainImage}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-md"
              />
              <div className="flex-1">
                <h2 className="text-lg font-medium">{item.name}</h2>
                <p className="text-gray-500">{item.collection}</p>
                <div className="flex items-center mt-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2 border"
                  >
                    -
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 border"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg">{formatPrice(item.price)}</div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm mt-2"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-10 border-t pt-6 text-right">
          <div className="text-xl font-medium mb-4">
            Total: {formatPrice(total)}
          </div>
          <div className="space-x-4">
            <button
              onClick={clearCart}
              className="px-6 py-3 border rounded-md hover:bg-gray-100"
            >
              Clear Cart
            </button>
            <button className="px-8 py-3 bg-black text-white rounded-md hover:opacity-90">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
