import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "The Fine Print Book Collection",
    desc: "Best Offer Save 30%. Grab it now!",
    btn: "Shop Collection",
    image: "https://picsum.photos/500/600?random=1",
  },
  {
    title: "How Innovation works",
    desc: "Discount available. Grab it now!",
    btn: "Shop Product",
    image: "https://picsum.photos/500/600?random=2",
  },
  {
    title: "Your Heart is the Sea",
    desc: "Limited stocks available. Grab it now!",
    btn: "Shop Collection",
    image: "https://picsum.photos/500/600?random=3",
  },
];

export default function Billboard() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, []);

  const s = slides[i];

  return (
    <section
      className="relative flex items-center py-10 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #1a1f35 100%)",
        height: 800,
      }}
    >
      <button
        onClick={() => setI((x) => (x + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-[#652527]/90 p-4 shadow-lg hover:bg-[#e96442] text-white z-10 transition-all hover:scale-110 active:scale-95"
        aria-label="Next"
      >
        →
      </button>
      <button
        onClick={() => setI((x) => (x - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-[#652527]/90 p-4 shadow-lg hover:bg-[#e96442] text-white z-10 transition-all hover:scale-110 active:scale-95"
        aria-label="Prev"
      >
        ←
      </button>

      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="grid items-center gap-10 md:grid-cols-2 animate-stagger">
          <div className="order-2 text-center md:order-1 md:text-left animate-fade-in-left">
            <h2 className="text-3xl font-bold md:text-5xl bg-gradient-to-r from-[#e96442] to-[#652527] bg-clip-text text-transparent font-fraunces">{s.title}</h2>
            <p className="mt-2 text-slate-300">{s.desc}</p>
            <Link
              to="/shop"
              className="mt-5 inline-flex rounded-xl bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95"
            >
              {s.btn}
            </Link>
          </div>

          <div className="order-1 flex justify-center md:order-2 animate-fade-in-right">
            <img src={s.image} alt="banner" className="max-h-130 w-auto object-contain drop-shadow-2xl rounded-2xl transition-transform transform hover:scale-110 duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}