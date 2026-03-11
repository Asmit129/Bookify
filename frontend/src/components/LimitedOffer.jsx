import { useEffect, useMemo, useState } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function LimitedOffer() {
  // Set a target date 3 days ahead (you can set any real date)
  const target = useMemo(() => Date.now() + 3 * 24 * 60 * 60 * 1000, []);

  const [left, setLeft] = useState(target - Date.now());

  useEffect(() => {
    const id = setInterval(() => setLeft(target - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const total = Math.max(0, left);
  const days = Math.floor(total / (24 * 60 * 60 * 1000));
  const hours = Math.floor((total / (60 * 60 * 1000)) % 24);
  const minutes = Math.floor((total / (60 * 1000)) % 60);
  const seconds = Math.floor((total / 1000) % 60);

  return (
    <section
      id="limited-offer"
      className="py-14 overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a2a4e 50%, #1e293b 100%)",
        height: 800,
      }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-96 h-96 bg-blue-600/20 rounded-full -top-48 right-1/3 blur-3xl"></div>
        <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full -bottom-48 -left-48 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 z-10">
        <div className="grid items-center gap-10 md:grid-cols-2 animate-stagger">
          <div className="flex justify-center animate-float">
            <img
              src="https://picsum.photos/500/600?random=71"
              alt="banner"
              className="max-h-130 w-auto object-contain drop-shadow-2xl rounded-2xl"
            />
          </div>

          <div className="text-center md:text-left animate-fade-in-left">
            <h2 className="text-4xl font-bold md:text-5xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              30% Discount on all items. Hurry Up !!!
            </h2>

            <div className="mt-8 inline-flex items-center gap-4 text-slate-100">
              <TimeBox label="Days" value={pad(days)} />
              <Sep />
              <TimeBox label="Hrs" value={pad(hours)} />
              <Sep />
              <TimeBox label="Min" value={pad(minutes)} />
              <Sep />
              <TimeBox label="Sec" value={pad(seconds)} />
            </div>

            <a
              href="/shop"
              className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all transform hover:scale-105 active:scale-95"
            >
              Shop Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimeBox({ label, value }) {
  return (
    <div className="grid pr-1 text-center animate-pulse-scale">
      <span className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{value}</span>
      <small className="text-sm text-slate-400 mt-1">{label}</small>
    </div>
  );
}

function Sep() {
  return <span className="text-5xl font-light text-blue-500 animate-pulse">:</span>;
}