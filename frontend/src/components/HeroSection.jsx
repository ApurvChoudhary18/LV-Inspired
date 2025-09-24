import React from "react";
import { ChevronRight } from "lucide-react";
import { heroContent, featuredProducts } from "../data/mock";
import img3 from "../assets/img3.jpg"
import img4 from "../assets/img4.jpg"
import img1 from "../assets/img1.jpg"
import img2 from "../assets/img2.jpg"
import video1 from "../assets/video1.mp4"


/**
 * Modified HeroSection:
 * - Removes the large site wordmark (GCG EYEWEAR).
 * - Uses subtitle ("Luxury Crafted for Visionaries") as the main hero heading,
 * and pushes it slightly lower on the hero area.
 */

export default function HeroSection() {
  const {
    subtitle,
    description,
    cta,
    heroImage: contentHeroImage,
    poster,
    title,
  } = heroContent || {};

  const firstProduct = Array.isArray(featuredProducts) && featuredProducts.length > 0 ? featuredProducts[0] : null;
  const productGalleryImage =
    firstProduct?.galleryImages && firstProduct.galleryImages.length > 0
      ? firstProduct.galleryImages[0]
      : null;

  const heroImage =
    contentHeroImage ||
    poster ||
    productGalleryImage ||
    firstProduct?.mainImage ||
    heroContent?.videoUrl ||
    "";

  const heroAlt = `${subtitle || "Hero image"}`;

  return (
    <section className="relative h-screen min-h-[680px] w-full flex items-start md:items-center justify-center overflow-hidden">
      {/* Desktop image */}
      {heroImage && (
        <img
          src={img3}
          alt={heroAlt}
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
          style={{ zIndex: 0 }}
        />
      )}

      {/* Mobile background */}
      {heroImage && (
        <div
          className="absolute inset-0 w-full h-full object-cover md:hidden"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 0,
          }}
          aria-hidden="true"
        />
      )}

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/35" style={{ zIndex: 5 }} />

      {/* Changes: 
        1. Changed positioning from `relative` to `absolute`. 
        2. Replaced `bottom-28` with `bottom-0` to pin it to the bottom of the hero section. 
        3. Removed `mt-10` as it is no longer needed with `absolute` positioning. 
      */}
      <div
        className="absolute z-10 w-full max-w-4xl px-6 text-center text-white bottom-0 pb-14"
      >
        {/*
          The `h1` and `p` and `a` tag remain the same inside this div.
          I've also added `w-full` to the div to ensure it centers the text properly.
        */}
        <h1
          className="text-xl md:text-2xl lg:text-3xl font-light tracking-wider mb-5 font-serif"
          style={{ lineHeight: 1.05 }}
        >
          {subtitle}
        </h1>

        {/* Short description */}
        {/* {description && (
          <p className="max-w-2xl mx-auto text-sm md:text-base font-light mb-8 opacity-85">
            {description}
          </p>
        )} */}

        {/* CTA */}
        <div className="flex justify-center">
          <a
            href="/collections/sunglasses"
            className="inline-flex items-center gap-3 border border-white/80 px-8 py-3 rounded-full hover:bg-white/10 transition transform hover:scale-[1.02]"
            aria-label={cta || "Explore Collection"}
          >
            <span className="text-sm md:text-base">{cta}</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* The bottom fade div is still necessary for the gradient effect */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"
        style={{ zIndex: 5 }}
      />
    </section>
  );
}