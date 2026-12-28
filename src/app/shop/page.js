import Link from "next/link";
import CatalogGrid from "@/components/CatalogGrid";

export const metadata = {
  title: "Shop — Blamo",
  description: "Browse our signature leather jacket collection.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-10 sm:py-14 px-4 sm:px-6 text-center">
        <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#888888] mb-2.5 sm:mb-3 font-medium">
          Our Collection
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#781e2d] tracking-tight">
          Shop Jackets
        </h1>
        <p className="mt-4 text-[#888888] max-w-md mx-auto text-sm leading-relaxed">
          Explore all colors and views of our signature cropped leather jackets.
        </p>
      </div>

      {/* Section 4 Component (CatalogGrid) */}
      <CatalogGrid />

      {/* Back home */}
      <div className="py-12 text-center bg-[#f9f9f9]">
        <Link
          href="/"
          className="text-sm text-[#888888] hover:text-[#111111] underline underline-offset-4 tracking-wider uppercase transition-colors duration-300"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
