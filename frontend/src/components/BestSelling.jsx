import { useRef } from "react";

function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const products = [
  { id: 1, img: "https://picsum.photos/300/400?random=11", title: "House of Sky Breath", author: "Lauren Asher", price: 870, off: "10% off" },
  { id: 2, img: "https://picsum.photos/300/400?random=12", title: "Heartland Stars", author: "Lauren Asher", price: 870 },
  { id: 3, img: "https://picsum.photos/300/400?random=13", title: "Heavenly Bodies", author: "Lauren Asher", price: 870 },
  { id: 4, img: "https://picsum.photos/300/400?random=14", title: "His Saving Grace", author: "Lauren Asher", price: 870, off: "10% off" },
  { id: 5, img: "https://picsum.photos/300/400?random=15", title: "My Dearest Darkest", author: "Lauren Asher", price: 870 },
  { id: 6, img: "https://picsum.photos/300/400?random=16", title: "The Story of Success", author: "Lauren Asher", price: 870 },
];

export default function BestSelling() {
  const scroller = useRef(null);

  const scrollByCards = (dir = 1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section id="best-selling-items" className="relative py-14 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between animate-fade-in-down">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-[#e96442] to-[#652527] bg-clip-text text-transparent font-fraunces">Best selling items</h3>
          <a
            href="/shop"
            className="inline-flex w-fit rounded-xl bg-[#652527] hover:bg-[#e96442] px-5 py-2.5 text-sm text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all transform hover:scale-105"
          >
            View All
          </a>
        </div>

        {/* arrows */}
        <button
          onClick={() => scrollByCards(-1)}
          className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-slate-700/80 hover:bg-slate-600 p-3 shadow-lg hover:shadow-orange-500/30 transition-all lg:block z-10 hover:scale-110 text-[#e96442]"
          aria-label="Prev"
        >
          <span className="text-xl">←</span>
        </button>
        <button
          onClick={() => scrollByCards(1)}
          className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-slate-700/80 hover:bg-slate-600 p-3 shadow-lg hover:shadow-orange-500/30 transition-all lg:block z-10 hover:scale-110 text-[#e96442]"
          aria-label="Next"
        >
          <span className="text-xl">→</span>
        </button>

        <div
          ref={scroller}
          className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p, idx) => (
            <div
              key={p.id}
              className="relative w-65 shrink-0 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 p-4 card-hover shadow-lg hover:shadow-orange-500/30 transition-all animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {p.off && (
                <div className="absolute left-4 top-4 z-10">
                  <p className="rounded-lg bg-[#652527] px-3 py-1 text-sm text-white font-semibold animate-pulse-scale">
                    {p.off}
                  </p>
                </div>
              )}

              <div className="relative overflow-hidden rounded-xl bg-slate-900/50 p-2">
                <img
                  src={p.img}
                  alt={p.title}
                  className="mx-auto h-48 w-auto object-contain drop-shadow-lg transition-transform duration-300 hover:scale-110"
                />
              </div>

              <h6 className="mt-4 font-semibold text-slate-100">
                <a href="/shop" className="hover:text-[#e96442] transition-colors">
                  {p.title}
                </a>
              </h6>

              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-slate-400">{p.author}</p>
                <div className="flex items-center gap-1 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Icon key={idx} name="star-fill" className="h-4 w-4" />
                  ))}
                </div>
              </div>

              <div className="mt-3 text-lg font-bold bg-gradient-to-r from-[#e96442] to-[#652527] bg-clip-text text-transparent">
                ${p.price}
              </div>

              {/* hover actions */}
              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-xl bg-[#652527] hover:bg-[#e96442] px-3 py-2 text-sm text-white font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95">
                  Add to cart
                </button>
                <button className="rounded-xl bg-slate-600 p-2.5 text-slate-100 hover:bg-[#652527] transition-all transform hover:scale-110" aria-label="Wishlist">
                  <Icon name="heart" className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-slate-400 lg:hidden text-center">
          Tip: Swipe horizontally to see more →
        </p>
      </div>
    </section>
  );
}