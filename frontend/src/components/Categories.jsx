import { Link } from "react-router-dom";

const cats = [
  { img: "https://picsum.photos/400/300?random=21", name: "Romance" },
  { img: "https://picsum.photos/400/300?random=22", name: "Lifestyle" },
  { img: "https://picsum.photos/400/300?random=23", name: "Recipe" },
];

export default function Categories() {
  return (
    <section id="categories" className="py-14 pt-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 animate-fade-in-down">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Categories</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3 animate-stagger">
          {cats.map((c, idx) => (
            <div key={c.name} className="relative overflow-hidden rounded-2xl group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <Link to="/shop">
                <div className="relative overflow-hidden h-70 rounded-2xl">
                  <img
                    src={c.img}
                    alt={c.name}
                    className="h-70 w-full object-cover rounded-2xl transition-transform duration-500 transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300"></div>
                </div>
              </Link>

              <div className="absolute bottom-4 left-4">
                <Link
                  to="/shop"
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all transform inline-block"
                >
                  {c.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}