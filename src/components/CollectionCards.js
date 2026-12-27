import Image from "next/image";

const jacketCards = [
  {
    id: 1,
    title: "Oxblood - Faux Leather Jacket",
    frontImg: "/jackets/oxblood 2-nobg.png",
    hoverImg: "/jackets/oxblood 1-nobg.png",
  },
  {
    id: 2,
    title: "Noir Matt - Faux Leather Jacket",
    frontImg: "/jackets/noir 1-nobg.png",
    hoverImg: "/jackets/noir 4-nobg.png",
  },
  {
    id: 3,
    title: "Bruno Matt - Faux Leather Jacket",
    frontImg: "/jackets/bruno 1-nobg.png",
    hoverImg: "/jackets/bruno 2-nobg.png",
  },
  {
    id: 4,
    title: "Ivory - Faux Leather Jacket",
    frontImg: "/jackets/ivory 4-nobg.png",
    hoverImg: "/jackets/ivory 2-nobg.png",
  },
];

export default function CollectionCards() {
  return (
    <section className="bg-[#F6F6F6] py-16 px-4 sm:px-6 border-t border-gray-100">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[0.35em] uppercase text-[#888888] mb-2 font-medium">
            The Collection
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#781e2d] tracking-tight">
            Jackets
          </h2>
        </div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {jacketCards.map((card) => (
            <div
              key={card.id}
              className="group relative block rounded-2xl bg-white border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative w-full aspect-square overflow-hidden bg-white">
                {/* Front Image */}
                <Image
                  src={card.frontImg}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-2 transition-all duration-500 ease-out group-hover:opacity-0 group-hover:scale-105"
                />

                {/* Hover Image */}
                <Image
                  src={card.hoverImg}
                  alt={`${card.title} alternate`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-2 opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
