"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const spotlightJackets = [
  {
    id: 1,
    title: "OXBLOOD LEATHER JACKET",
    price: "Rs. 24,900",
    originalPrice: "Rs. 28,500",
    image: "/jackets/img 1.jpeg",
  },
  {
    id: 2,
    title: "OBSIDIAN LEATHER JACKET",
    price: "Rs. 22,500",
    originalPrice: "Rs. 26,000",
    image: "/jackets/img 3.jpeg",
  },
  {
    id: 3,
    title: "ESPRESSO LEATHER JACKET",
    price: "Rs. 25,900",
    originalPrice: "Rs. 29,000",
    image: "/jackets/img 5.jpeg",
  },
  {
    id: 4,
    title: "IVORY LEATHER JACKET",
    price: "Rs. 23,900",
    originalPrice: "Rs. 27,500",
    image: "/jackets/img 7.jpeg",
  },
];

function SpotlightCard({ item }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative w-full aspect-[4/5] overflow-hidden bg-[#f4f4f4] shadow-sm hover:shadow-xl transition-all duration-700 ease-out rounded-none cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="relative w-full h-full block overflow-hidden bg-white">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 1024px) 100vw, 680px"
          className="object-contain p-4 pt-20 transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Top Scrim Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-transparent pointer-events-none" />

        {/* Top Title & Price Overlay */}
        <div className="absolute top-8 sm:top-10 inset-x-4 text-center z-10 pointer-events-none">
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight uppercase drop-shadow-sm">
            {item.title}
          </h3>
          <div className="flex items-center justify-center gap-2 mt-1.5 text-sm sm:text-base font-semibold drop-shadow-sm">
            <span className="text-white">{item.price}</span>
            <span className="text-white/60 line-through text-xs sm:text-sm font-normal">
              {item.originalPrice}
            </span>
          </div>
        </div>

        {/* Center Circular SHOP Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#430000] group-hover:text-white">
            SHOP
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SpotlightSection() {
  return (
    <section className="relative w-full bg-[#ffffff] text-[#111111] py-16 sm:py-24 border-t border-neutral-200">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start flex flex-col justify-center items-start pt-2 lg:pt-12 pb-6 space-y-6">
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.03em] text-[#781e2d] uppercase leading-[1.08]">
              Elevate your everyday layering with a jacket
            </h2>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-[440px]">
              Crafted for effortless style and all-day comfort, it’s the perfect
              layer for every season. Clean, versatile, and built to move with
              you.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-10 py-3.5 bg-[#000000] hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase rounded-none transition-all duration-300 shadow-sm active:scale-95"
            >
              VIEW ALL
            </Link>
          </div>

          {/* Right Vertical Stack of 4 Jacket Cards */}
          <div className="lg:col-span-7 flex flex-col gap-10 sm:gap-14 w-full">
            {spotlightJackets.map((item) => (
              <SpotlightCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
