import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

export default function AccountPage() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen pt-28 text-center">
        <h2 className="text-2xl font-medium">Not signed in</h2>
        <p className="text-gray-600 mt-4">
          Please <Link to="/login" className="underline">login</Link> to view your account.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-light">Hello, {user.name}</h1>
            <div className="text-sm text-gray-600">{user.email}</div>
          </div>
          <div>
            <button
              onClick={logout}
              className="px-4 py-2 border rounded hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        </div>

        <section className="mb-8">
          <h2 className="text-xl font-medium mb-3">My Orders</h2>
          <div className="p-6 border rounded text-gray-600">
            No orders yet — this is a demo.
          </div>
        </section>

        <section>
          <h2 className="text-xl font-medium mb-3">Account Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded">
              <div className="text-sm text-gray-500">Name</div>
              <div className="mt-1">{user.name}</div>
            </div>
            <div className="p-4 border rounded">
              <div className="text-sm text-gray-500">Email</div>
              <div className="mt-1">{user.email}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
