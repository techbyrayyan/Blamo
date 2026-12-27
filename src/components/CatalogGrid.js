"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const catalogProducts = [
  {
    id: 1,
    title: "Oxblood - Faux Leather Jacket — Front",
    image: "/jackets/oxblood 2-nobg.png",
    href: "/product/oxblood-leather-jacket",
  },
  {
    id: 2,
    title: "Oxblood - Faux Leather Jacket — Back",
    image: "/jackets/oxblood 1-nobg.png",
    href: "/product/oxblood-leather-jacket?view=1",
  },
  {
    id: 3,
    title: "Noir Matt - Faux Leather Jacket — Front",
    image: "/jackets/noir 1-nobg.png",
    href: "/product/noir-leather-jacket",
  },
  {
    id: 4,
    title: "Noir Matt - Faux Leather Jacket — Back",
    image: "/jackets/noir 4-nobg.png",
    href: "/product/noir-leather-jacket?view=1",
  },
  {
    id: 5,
    title: "Bruno Matt - Faux Leather Jacket — Front",
    image: "/jackets/bruno 1-nobg.png",
    href: "/product/bruno-leather-jacket",
  },
  {
    id: 6,
    title: "Bruno Matt - Faux Leather Jacket — Back",
    image: "/jackets/bruno 2-nobg.png",
    href: "/product/bruno-leather-jacket?view=1",
  },
  {
    id: 7,
    title: "Ivory - Faux Leather Jacket — Front",
    image: "/jackets/ivory 4-nobg.png",
    href: "/product/ivory-leather-jacket",
  },
  {
    id: 8,
    title: "Ivory - Faux Leather Jacket — Back",
    image: "/jackets/ivory 2-nobg.png",
    href: "/product/ivory-leather-jacket?view=1",
  },
];

function ShoppingBagIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  );
}

function CatalogCard({ product, index }) {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${(index % 4) * 60}ms` }}
      className={`group relative aspect-[3/4] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/90 bg-[#ffffff] shadow-xs hover:shadow-2xl transition-all duration-500 cursor-pointer ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <Link
        href={product.href}
        aria-label={product.title}
        className="relative w-full h-full block overflow-hidden bg-white"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        {/* Hover Dim & Quick-Action Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 bg-black/0 group-hover:bg-black/25 transition-colors duration-300">
          <div className="flex flex-col items-center gap-1.5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
            <span className="w-11 h-11 rounded-full bg-white text-[#430000] flex items-center justify-center shadow-lg hover:bg-[#430000] hover:text-white transition-colors duration-200">
              <ShoppingBagIcon />
            </span>
            <span className="text-[10px] font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] whitespace-nowrap">
              Add to Cart
            </span>
          </div>

          <div className="flex flex-col items-center gap-1.5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out delay-75">
            <span className="w-11 h-11 rounded-full bg-[#430000] text-white flex items-center justify-center shadow-lg hover:bg-[#7c1d29] transition-colors duration-200">
              <ZapIcon />
            </span>
            <span className="text-[10px] font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] whitespace-nowrap">
              Buy Now
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function CatalogGrid() {
  return (
    <section
      id="catalog"
      className="relative w-full bg-[#f9f9f9] py-14 sm:py-20 border-t border-neutral-200"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {catalogProducts.map((product, index) => (
            <CatalogCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
