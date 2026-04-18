import React, { useEffect, useRef } from "react";
import { assets } from "../assets/assets";

function BrandSection() {
  const sliderRef = useRef(null);

  const brands = [
    assets.HM,
    assets.max,
    assets.trends,
    assets.zara,
    assets.AllenSolly,
    assets.Burberry,
    assets.gucci,
    assets.Levis,
  ];

  const allBrands = [...brands, ...brands];

  useEffect(() => {
    const slider = sliderRef.current;
    let scrollAmount = 0;

    const slide = () => {
      if (!slider) return;

      scrollAmount += 1;
      slider.scrollLeft = scrollAmount;

      if (scrollAmount >= slider.scrollWidth / 2) {
        scrollAmount = 0;
      }
    };

    const interval = setInterval(slide, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 mt-5 mb-5 bg-gray-200">
      <div className="px-4 mx-auto ">
        <h1 className="mb-8 text-2xl font-bold text-center text-gray-800 md:text-3xl">
          Top Brands
        </h1>

        <div ref={sliderRef} className="flex gap-6 overflow-hidden">
          {allBrands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center min-w-[180px] h-24 bg-white rounded-xl  "
            >
              <img src={brand} alt="brand" className="object-contain h-15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrandSection;
