"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

const SIZE_GUIDE = [
  { size: "Small", length: "26.5", shoulders: "18", chest: "21.5", sleeves: "24.5" },
  { size: "Medium", length: "27.0", shoulders: "19", chest: "22.5", sleeves: "25.5" },
  { size: "Large", length: "27.5", shoulders: "19.5", chest: "23.5", sleeves: "25.7" },
  { size: "X-Large", length: "28.0", shoulders: "20.5", chest: "24.5", sleeves: "26.0" },
];

const HOW_TO_MEASURE = [
  { label: "Length", desc: "From highest point of shoulder to bottom hem." },
  { label: "Shoulders", desc: "From shoulder edge to shoulder edge." },
  { label: "Chest", desc: "Across the fullest part of the chest (pit to pit)." },
  { label: "Sleeves", desc: "From shoulder seam to end of cuff." },
];

export default function ProductDetailClient({ product }) {
  const searchParams = useSearchParams();
  const initialViewParam = Number(searchParams.get("view") ?? 0);
  const safeInitialIdx =
    Number.isInteger(initialViewParam) &&
    initialViewParam >= 0 &&
    initialViewParam < product.images.length
      ? initialViewParam
      : 0;

  const [selectedImageIdx, setSelectedImageIdx] = useState(safeInitialIdx);
  const [selectedSize, setSelectedSize] = useState("L");
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const router = useRouter();
  const { addItem } = useCart();

  useEffect(() => {
    setSelectedImageIdx(safeInitialIdx);
  }, [safeInitialIdx, product.slug]);

  const activeImage = product.images[selectedImageIdx] || product.images[0];

  const handleAddToCart = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      colorName: product.colorName,
      size: selectedSize,
      priceNum: product.priceNum,
      price: product.price,
      image: product.images[0]?.src || "",
      quantity,
    });
    setActionMessage(
      `Added ${quantity} × ${product.name} (${product.colorName}, Size ${selectedSize}) to cart.`
    );
  };

  const handleBuyNow = () => {
    router.push(
      `/checkout?jacket=${encodeURIComponent(product.slug)}&size=${encodeURIComponent(
        selectedSize
      )}&qty=${quantity}`
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] py-6 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-neutral-500 mb-6 sm:mb-8"
        >
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/#catalog" className="hover:text-[#111111] transition-colors">
            Jackets
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* ── LEFT COLUMN: PRODUCT GALLERY (All 4 Images of Selected Color) ── */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Showcase Image */}
            <div className="relative aspect-square w-full rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-xs">
              <Image
                src={activeImage.src}
                alt={`${product.name} - ${activeImage.label}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain p-6 transition-all duration-300"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111]/85 text-white text-[10px] font-semibold uppercase tracking-[0.2em]">
                {activeImage.label}
              </span>
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-neutral-100 text-[#111111] text-[10px] font-semibold tracking-wider">
                {selectedImageIdx + 1} / {product.images.length}
              </span>
            </div>

            {/* 4-Image Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {product.images.map((img, idx) => {
                const isActive = idx === selectedImageIdx;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View ${img.label}`}
                    className={`group relative aspect-square rounded-lg sm:rounded-xl border bg-white overflow-hidden transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-[#111111] ring-2 ring-[#111111]/15 shadow-sm"
                        : "border-neutral-200 hover:border-neutral-400 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={`${product.name} ${img.label}`}
                      fill
                      sizes="(max-width: 640px) 25vw, 180px"
                      className="object-contain p-1.5 sm:p-2 transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="hidden sm:block absolute bottom-1.5 inset-x-1.5 text-center text-[9px] font-medium tracking-wider uppercase text-neutral-600 bg-white/90 rounded py-0.5 truncate">
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT COLUMN: PRODUCT INFO, COLOR, SIZE & DETAILS ── */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Brand + SKU + Stock */}
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#111111]">
                  BLAMO
                </span>
                <span className="text-xs text-neutral-400">•</span>
                <span className="text-xs text-neutral-500 tracking-wider">
                  {product.sku}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-widest">
                In Stock
              </span>
            </div>

            {/* Title & Price */}
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[0.02em] text-[#781e2d] uppercase leading-tight">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm text-neutral-500 font-medium">
                {product.subtitle}
              </p>

              <div className="mt-4 flex items-center gap-3 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-[#111111]">
                  {product.price}
                </span>
                <span className="text-base text-neutral-400 line-through">
                  {product.originalPrice}
                </span>
                <span className="inline-flex items-baseline gap-1 px-3 py-1 rounded bg-[#781e2d] text-white text-xs font-bold tracking-wider uppercase shadow-xs">
                  <span>FLAT</span>
                  <span className="text-base sm:text-lg font-black leading-none">27%</span>
                  <span>OFF</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-neutral-600 leading-relaxed">
              {product.description}
            </p>

            {/* Color (Current Product Only) */}
            <div className="pt-2 border-t border-neutral-100">
              <div className="mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
                  Color:{" "}
                  <span className="font-normal text-neutral-600">
                    {product.colorName}
                  </span>
                </span>
              </div>
              <div className="inline-flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-[#111111] bg-neutral-50 shadow-xs">
                <span
                  className="w-8 h-8 rounded-lg border border-black/10 block"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="text-xs font-semibold text-[#111111]">
                  {product.colorName}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="pt-2 border-t border-neutral-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
                  Size:{" "}
                  <span className="font-normal text-neutral-600">
                    {selectedSize}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="text-xs font-semibold underline underline-offset-4 text-neutral-600 hover:text-[#111111] cursor-pointer"
                >
                  {showSizeGuide ? "Hide Size Guide" : "Size Guide"}
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs font-bold uppercase tracking-widest border rounded-lg transition-all duration-200 cursor-pointer ${
                        active
                          ? "bg-[#2B050A] text-white border-[#2B050A] shadow-sm"
                          : "bg-white text-[#2B050A] border-neutral-300 hover:border-[#2B050A]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-4 rounded-xl border border-[#2B050A]/20 bg-[#FAF6F2] p-4 space-y-4 overflow-x-auto">
                  <div className="text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#2B050A]">
                      Size Chart — Jacket
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-[#2B050A]/20 bg-white">
                    <table className="w-full min-w-[320px] text-xs text-center">
                      <thead>
                        <tr className="bg-[#4E1018] text-white">
                          <th className="py-2.5 px-2 font-semibold">Size</th>
                          <th className="py-2.5 px-2 font-semibold">
                            Length <span className="block text-[10px] font-normal opacity-80">(in)</span>
                          </th>
                          <th className="py-2.5 px-2 font-semibold">
                            Shoulders <span className="block text-[10px] font-normal opacity-80">(in)</span>
                          </th>
                          <th className="py-2.5 px-2 font-semibold">
                            Chest <span className="block text-[10px] font-normal opacity-80">(in)</span>
                          </th>
                          <th className="py-2.5 px-2 font-semibold">
                            Sleeves <span className="block text-[10px] font-normal opacity-80">(in)</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2B050A]/10 text-[#2B050A]">
                        {SIZE_GUIDE.map((row) => (
                          <tr key={row.size} className="hover:bg-[#FAF6F2]/70">
                            <td className="py-2 px-2 font-bold">{row.size}</td>
                            <td className="py-2 px-2">{row.length}</td>
                            <td className="py-2 px-2">{row.shoulders}</td>
                            <td className="py-2 px-2">{row.chest}</td>
                            <td className="py-2 px-2">{row.sleeves}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="pt-1 space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#4E1018] text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                      How To Measure
                    </span>
                    <ul className="space-y-1 text-[11px] text-[#2B050A]/85">
                      {HOW_TO_MEASURE.map((item) => (
                        <li key={item.label}>
                          <strong className="font-bold text-[#2B050A]">{item.label}</strong> – {item.desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity & Action Buttons */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center border border-neutral-300 rounded-lg">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2.5 text-base font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-4 py-2.5 text-sm font-bold min-w-[40px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3.5 py-2.5 text-base font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-lg transition-all duration-200 active:scale-[0.99] cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-3.5 px-6 bg-[#430000] hover:bg-[#5e0000] text-white text-xs font-bold tracking-[0.2em] uppercase rounded-lg transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                Buy Now — Rs. {(product.priceNum * quantity).toLocaleString()}
              </button>

              {actionMessage && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
                  {actionMessage}
                </div>
              )}
            </div>

            {/* Product Details & Specifications */}
            <div className="pt-4 border-t border-neutral-200 space-y-4">
              <h2 className="font-heading text-xs font-bold uppercase tracking-[0.25em] text-[#781e2d]">
                Product Specifications
              </h2>
              <dl className="divide-y divide-neutral-100 text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-start justify-between gap-4"
                  >
                    <dt className="text-neutral-500 font-medium shrink-0">
                      {spec.label}
                    </dt>
                    <dd className="text-[#111111] font-semibold text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Shipping & Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {[
                  "Cash on Delivery",
                  "7-Day Easy Exchange",
                ].map((perk) => (
                  <div
                    key={perk}
                    className="rounded-lg bg-neutral-50 border border-neutral-200/70 px-3 py-2.5 text-center text-[11px] font-semibold text-neutral-700"
                  >
                    {perk}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
