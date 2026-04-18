/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from "react";
import { assets } from "../assets/assets";
import BrandSection from "../components/Brands";
import AllProducts from "./AllProducts";

function HomePage() {
  const slides = [
    {
      image: assets.Slide1,
      title: "Welcome to Our Store",
      desc: "Discover premium fashion collections crafted with elegance and comfort.",
    },
    {
      image: assets.Slide2,
      title: "Premium Collection",
      desc: "Upgrade your wardrobe with high-quality designs.",
    },
    {
      image: assets.Slide3,
      title: "New Arrivals",
      desc: "Fresh styles just dropped! Shop now.",
    },
  ];

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!isPaused) {
      startAutoPlay();
    }
    return () => stopAutoPlay();
  }, [isPaused]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      {/* SLIDER */}
      <div
        className="w-full px-4 py-6 bg-gray-200 sm:px-6 md:px-12"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          {/* TRACK */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {slides.map((slide, i) => (
              <div key={i} className="min-w-full relative">
                <img
                  src={slide.image}
                  className="w-full h-[250px] sm:h-[350px] md:h-[500px] object-cover"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* TEXT */}
                <div className="absolute inset-0 flex items-center">
                  <div className="px-6 sm:px-10 md:px-16 max-w-xl text-white">
                    <h2 className="text-xl sm:text-3xl md:text-5xl font-bold">
                      {slide.title}
                    </h2>

                    <p className="mt-2 text-sm sm:text-lg md:text-xl text-gray-200">
                      {slide.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* LEFT BUTTON */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black text-white p-3 rounded-full"
          >
            ❮
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black text-white p-3 rounded-full"
          >
            ❯
          </button>

          {/* DOTS */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === i ? "bg-white scale-125" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <BrandSection />
      <AllProducts />
    </>
  );
}

export default HomePage;