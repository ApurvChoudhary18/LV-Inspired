// frontend/src/components/VideoSection.jsx
import React from "react";
import video1 from "../assets/video1.mp4"; // adjust path agar alag ho
import posterImg from "../assets/img4.jpg";    // poster / fallback image

const VideoSection = ({ className = "" }) => {
  return (
    <section className={`w-full overflow-hidden ${className}`}>
      {/* Container to keep 16:9 / hero-like aspect ratio but full width */}
      <div className="relative w-full">
        {/* Video (desktop & larger screens) */}
        <video
          className="w-full h-auto object-cover hidden md:block"
          src={video1}
          poster={posterImg}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Model wearing sunglasses walking"
        />

        {/* For mobile we will show a poster image (to save bandwidth) */}
        <div
          className="block md:hidden w-full h-[60vw] bg-center bg-cover"
          style={{ backgroundImage: `url(${posterImg})` }}
          role="img"
          aria-label="Model wearing sunglasses walking (mobile poster)"
        />

        {/* Dark overlay + centered CTA text if you want */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        {/* Optional centered text/cta over video (toggle by commenting) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Example: keep empty or add CTA */}
          {/* <div className="text-center text-white max-w-3xl px-4 pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-light mb-4">Campaign Title</h2>
            <p className="text-sm md:text-lg opacity-90">Short description or CTA goes here</p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
