function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const services = [
  {
    icon: "cart-outline",
    title: "Free delivery",
    desc: "Consectetur adipi elit lorem ipsum dolor sit amet.",
  },
  {
    icon: "quality",
    title: "Quality guarantee",
    desc: "Dolor sit amet orem ipsu mcons ectetur adipi elit.",
  },
  {
    icon: "price-tag",
    title: "Daily offers",
    desc: "Amet consectetur adipi elit loreme ipsum dolor sit.",
  },
  {
    icon: "shield-plus",
    title: "100% secure payment",
    desc: "Rem Lopsum dolor sit amet, consectetur adipi elit.",
  },
];

export default function Services() {
  return (
    <section id="company-services" className="py-14 pb-0 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-stagger">
          {services.map((s, idx) => (
            <div key={s.title} className="flex gap-4 p-4 rounded-xl bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600 card-hover transition-all animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="pt-1">
                <Icon name={s.icon} className="h-9 w-9 text-blue-400" />
              </div>
              <div>
                <h4 className="mb-1 text-lg font-semibold text-slate-100">
                  {s.title}
                </h4>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}