import { useEffect, useState } from "react";

function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const reviews = [
  { name: "Emma Chamberlin", text: `"I stumbled upon this bookstore while visiting the city, and it instantly became my favorite spot. The cozy atmosphere, friendly staff, and wide selection of books make every visit a delight!"` },
  { name: "Thomas John", text: `"As an avid reader, I'm always on the lookout for new releases, and this bookstore never disappoints. They always have the latest titles, and their recommendations have introduced me to some incredible reads!"` },
  { name: "Kevin Bryan", text: `"I ordered a few books online from this store, and I was impressed by the quick delivery and careful packaging. It's clear that they prioritize customer satisfaction, and I'll definitely be shopping here again!"` },
  { name: "Stevin", text: `“I stumbled upon this tech store while searching for a new laptop, and I couldn't be happier with my experience! The staff was incredibly knowledgeable and guided me through the process of choosing the perfect device for my needs. Highly recommended!”` },
  { name: "Roman", text: `“I stumbled upon this tech store while searching for a new laptop, and I couldn't be happier with my experience! The staff was incredibly knowledgeable and guided me through the process of choosing the perfect device for my needs. Highly recommended!”` },
];

export default function Reviews() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % reviews.length), 5000);
    return () => clearInterval(id);
  }, []);

  const r = reviews[i];

  return (
    <section
      id="customers-reviews"
      className="relative py-14 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a2a4e 50%, #1e293b 100%)",
        height: 600,
      }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-96 h-96 bg-blue-600/20 rounded-full -top-48 -right-48 blur-3xl"></div>
        <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full -bottom-48 -left-48 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="mb-6 text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Customers reviews</h3>

          <div className="relative rounded-2xl border border-slate-600 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur p-8 text-left shadow-xl card-hover">
            <blockquote className="text-slate-300 text-lg italic">"{r.text}"</blockquote>

            <div className="mt-4 flex items-center gap-1 text-yellow-400">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Icon key={idx} name="star-fill" className="h-5 w-5" />
              ))}
            </div>

            <h5 className="mt-3 font-semibold text-slate-100">— {r.name}</h5>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  idx === i ? "bg-blue-500 w-8" : "bg-slate-600 hover:bg-slate-500"
                }`}
                aria-label={`Review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setI((x) => (x - 1 + reviews.length) % reviews.length)}
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-blue-600/80 p-3 shadow-lg hover:bg-blue-500 text-white lg:block z-20 transition-all hover:scale-110"
        aria-label="Prev"
      >
        ←
      </button>
      <button
        onClick={() => setI((x) => (x + 1) % reviews.length)}
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-blue-600/80 p-3 shadow-lg hover:bg-blue-500 text-white lg:block z-20 transition-all hover:scale-110"
        aria-label="Next"
      >
        →
      </button>
    </section>
  );
}