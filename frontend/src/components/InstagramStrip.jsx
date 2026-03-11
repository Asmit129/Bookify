function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const insta = [
  "https://picsum.photos/200/200?random=61",
  "https://picsum.photos/200/200?random=62",
  "https://picsum.photos/200/200?random=63",
  "https://picsum.photos/200/200?random=64",
  "https://picsum.photos/200/200?random=65",
  "https://picsum.photos/200/200?random=66",
];

export default function InstagramStrip() {
  return (
    <section id="instagram" className="py-14 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 text-center animate-fade-in-down">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Instagram</h3>
          <p className="mt-2 text-slate-400">Follow us on Instagram @bookify for daily updates</p>
        </div>

        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 animate-stagger">
          {insta.map((src, idx) => (
            <a
              key={idx}
              href="https://instagram.com/"
              className="group relative overflow-hidden rounded-2xl animate-fade-in-up"
              target="_blank"
              rel="noreferrer"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <img src={src} alt="instagram" className="h-40 w-full object-cover transition-transform duration-500 transform group-hover:scale-110" />

              <div className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/50">
                <Icon
                  name="instagram"
                  className="h-8 w-8 text-white opacity-0 transition group-hover:opacity-100 transform group-hover:scale-110"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}