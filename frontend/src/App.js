import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster"; // optional
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CollectionSection from "./components/CollectionSection";
import FeaturedProducts from "./components/FeaturedProducts";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import ProductPage from "./components/ProductPage";
import CollectionPage from "./components/CollectionPage";
import VideoSection from "./components/VideoSection";
import CartPage from "./components/CartPage";
import LoginPage from "./Pages/LoginPage";
import AccountPage from "./Pages/AccountPage";
import PrivateRoute from "./components/PrivateRoute";

import "./App.css";

const Home = () => (
  <div className="min-h-screen bg-white">
    <Header />
    <main>
      <HeroSection />
      <CollectionSection />
      <FeaturedProducts />
      <VideoSection />
      <AboutSection />
    </main>
    <Footer />
  </div>
);

const Collections = () => (
  <div className="min-h-screen">
    <Header />
    <main className="pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-6xl font-light tracking-wider text-black mb-6">
            All Collections
          </h1>
          <div className="w-24 h-px bg-black mx-auto mb-8"></div>
        </div>
        <CollectionSection />
      </div>
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/about" element={<div><Header /><AboutSection /><Footer/></div>} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <AccountPage />
            </PrivateRoute>
          }
        />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
