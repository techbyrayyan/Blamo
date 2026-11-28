import Link from "next/link";

export const metadata = {
  title: "Shop — Blamo",
  description: "Browse our premium formal shirt collection.",
};

const products = [
  { id: 1, name: "Classic Black Formal", price: "Rs. 3,499", color: "#111111", badge: "Bestseller" },
  { id: 2, name: "Soft Pink Formal",     price: "Rs. 2,999", color: "#F2E6E9", badge: "New" },
  { id: 3, name: "Sky Blue Formal",      price: "Rs. 2,999", color: "#D6E8F5", badge: null },
  { id: 4, name: "Pure White Formal",    price: "Rs. 2,799", color: "#F9F9F9", badge: null },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14 fade-in-up">
          <p className="text-xs tracking-[0.3em] uppercase text-[#888888] mb-3 font-medium">
            Our Collection
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#111111] tracking-tight">
            Formal Shirts
          </h1>
          <p className="mt-4 text-[#888888] max-w-md mx-auto text-sm leading-relaxed">
            Handpicked premium formal shirts for every occasion.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(({ id, name, price, color, badge }) => (
            <div
              key={id}
              className="group relative bg-[#F9F9F9] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-400 hover:-translate-y-2 cursor-pointer"
            >
              {badge && (
                <span className="absolute top-4 left-4 z-10 text-[10px] font-bold tracking-widest uppercase bg-[#111111] text-white px-3 py-1 rounded-full">
                  {badge}
                </span>
              )}
              {/* Product image area */}
              <div
                className="h-56 flex items-center justify-center"
                style={{ backgroundColor: color === "#111111" ? "#1a1a1a" : color }}
              >
                <span className="text-6xl opacity-30">👔</span>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-[#111111] tracking-wide mb-1">{name}</h3>
                <p className="text-[#888888] text-sm font-medium">{price}</p>
                <button className="mt-4 w-full py-2.5 bg-[#111111] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#333] transition-all duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Back home */}
        <div className="text-center mt-16">
          <Link
            href="/"
            className="text-sm text-[#888888] hover:text-[#111111] underline underline-offset-4 tracking-wider uppercase transition-colors duration-300"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
