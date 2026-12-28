import HeroSlider from "@/components/HeroSlider";
import CollectionCards from "@/components/CollectionCards";
import SpotlightSection from "@/components/SpotlightSection";
import CatalogGrid from "@/components/CatalogGrid";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-white min-h-[60vh] sm:min-h-[75vh] lg:min-h-[92vh] flex flex-col items-center justify-center px-3 sm:px-6 py-10 sm:py-16 lg:py-20">

        {/* Soft background blobs */}
        <div className="absolute top-[-60px] left-[-80px] w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-[#F2E6E9] opacity-40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-60px] right-[-60px] w-[240px] h-[240px] sm:w-[360px] sm:h-[360px] lg:w-[450px] lg:h-[450px] rounded-full bg-[#D6E8F5] opacity-40 blur-3xl pointer-events-none" />

        <HeroSlider />
      </section>

      {/* ── COLLECTION CARDS (4 Cards, Front + Hover Image) ── */}
      <CollectionCards />

      {/* ── SECTION 3: EDITORIAL SPOTLIGHT ── */}
      <SpotlightSection />

      {/* ── SECTION 4: 8-CARD CATALOG GRID ── */}
      <CatalogGrid />

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-100 py-8 px-6 text-center">
        <p className="text-xs text-[#888888] tracking-widest uppercase">
          © 2026 Blamo. All rights reserved.
        </p>
      </footer>

    </div>
  );
}



