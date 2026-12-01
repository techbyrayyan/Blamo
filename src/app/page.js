import HeroSlider from "@/components/HeroSlider";
import CollectionCards from "@/components/CollectionCards";
import SpotlightSection from "@/components/SpotlightSection";
import CatalogGrid from "@/components/CatalogGrid";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden bg-white min-h-[92vh] flex flex-col items-center justify-center px-6 py-20">

        {/* Soft background blobs */}
        <div className="absolute top-[-80px] left-[-100px] w-[500px] h-[500px] rounded-full bg-[#F2E6E9] opacity-40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] right-[-80px] w-[450px] h-[450px] rounded-full bg-[#D6E8F5] opacity-40 blur-3xl pointer-events-none" />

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



