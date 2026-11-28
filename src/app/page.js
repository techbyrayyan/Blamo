import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";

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

      {/* ── COLOR PALETTE STRIP ── */}
      <section className="bg-[#F9F9F9] py-10 px-6 border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center fade-in-up">
          <p className="text-xs tracking-[0.3em] uppercase text-[#888888] mb-6 font-medium">
            Available Colors
          </p>
          <div className="flex items-center justify-center gap-5">
            {[
              { color: "#111111", label: "Classic Black" },
              { color: "#F2E6E9", label: "Soft Pink", border: true },
              { color: "#D6E8F5", label: "Sky Blue", border: true },
              { color: "#FFFFFF", label: "Pure White", border: true },
            ].map(({ color, label, border }) => (
              <div key={label} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div
                  className="w-10 h-10 rounded-full shadow-md group-hover:scale-110 transition-transform duration-300"
                  style={{
                    backgroundColor: color,
                    border: border ? "1.5px solid #ddd" : "none",
                  }}
                />
                <span className="text-[10px] tracking-wider text-[#888888] uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 fade-in-up">
            <p className="text-xs tracking-[0.3em] uppercase text-[#888888] mb-3 font-medium">Why Blamo</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#111111]">Crafted for Excellence</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: "✦",
                title: "Premium Fabric",
                desc: "100% Egyptian cotton with a smooth finish that feels luxurious against your skin all day long.",
              },
              {
                icon: "◈",
                title: "Perfect Fit",
                desc: "Tailored slim-fit cuts designed for the modern gentleman — confident and sharp.",
              },
              {
                icon: "⬡",
                title: "Timeless Style",
                desc: "Classic formal designs that never go out of fashion. Dress smart, every single day.",
              },
            ].map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className={`text-center p-8 rounded-2xl bg-[#F9F9F9] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 fade-in-up fade-in-up-delay-${i + 1}`}
              >
                <div className="text-3xl mb-4 text-[#111111]">{icon}</div>
                <h3 className="text-lg font-bold text-[#111111] mb-3 tracking-wide">{title}</h3>
                <p className="text-[#888888] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-[#111111] text-white py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Ready to Elevate Your Style?
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Browse our full collection of formal shirts and find your perfect fit.
          </p>
          <Link
            href="/shop"
            className="inline-block px-12 py-4 bg-white text-[#111111] text-sm font-bold tracking-widest uppercase rounded-full hover:bg-[#F2E6E9] transition-all duration-300"
          >
            Explore Shop
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-white border-t border-gray-100 py-8 px-6 text-center">
        <p className="text-xs text-[#888888] tracking-widest uppercase">
          © 2026 Blamo. All rights reserved.
        </p>
      </footer>

    </div>
  );
}



