function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const blockData = [
  {
    title: "Featured",
    items: [
      { img: "https://picsum.photos/100/150?random=41", name: "Echoes of the Ancients", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=42", name: "The Midnight Garden", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=43", name: "Shadow of the Serpent", author: "Lauren Asher", price: 870 },
    ],
  },
  {
    title: "Latest items",
    items: [
      { img: "https://picsum.photos/100/150?random=44", name: "Whispering Winds", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=45", name: "The Forgotten Realm", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=46", name: "Moonlit Secrets", author: "Lauren Asher", price: 870 },
    ],
  },
  {
    title: "Best reviewed",
    items: [
      { img: "https://picsum.photos/100/150?random=47", name: "The Crystal Key", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=48", name: "Starlight Sonata", author: "Lauren Asher", price: 870 },
      { img: "https://picsum.photos/100/150?random=49", name: "Tales of the Enchanted Forest", author: "Lauren Asher", price: 870 },
    ],
  },
  {
    title: "On sale",
    items: [
      { img: "https://picsum.photos/100/150?random=50", name: "The Phoenix Chronicles", author: "Lauren Asher", price: 999, old: 1666 },
      { img: "https://picsum.photos/100/150?random=51", name: "Dreams of Avalon", author: "Lauren Asher", price: 410, old: 500 },
      { img: "https://picsum.photos/100/150?random=52", name: "Legends of the Dragon Isles", author: "Lauren Asher", price: 500, old: 600 },
    ],
  },
];

export default function ItemsListing() {
  return (
    <section id="items-listing" className="py-14 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-stagger">
          {blockData.map((b, blockIdx) => (
            <div key={b.title} className="rounded-2xl border border-slate-600 bg-gradient-to-br from-slate-700 to-slate-800 p-5 card-hover animate-fade-in-up" style={{ animationDelay: `${blockIdx * 0.1}s` }}>
              <h3 className="mb-6 text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{b.title}</h3>

              <div className="space-y-5">
                {b.items.map((it, idx) => (
                  <div key={it.name}>
                    <div className="flex gap-4">
                      <img
                        src={it.img}
                        alt={it.name}
                        className="h-20 w-16 rounded-lg object-cover shadow-sm border border-slate-600"
                      />
                      <div className="min-w-0 flex-1">
                        <h6 className="truncate font-semibold text-slate-100">
                          <a href="/shop" className="hover:text-blue-400 transition-colors">
                            {it.name}
                          </a>
                        </h6>

                        <div className="mt-1 flex items-center gap-2">
                          <p className="text-sm text-slate-400">{it.author}</p>
                          <div className="flex items-center gap-1 text-yellow-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Icon key={i} name="star-fill" className="h-3.5 w-3.5" />
                            ))}
                          </div>
                        </div>

                        <div className="mt-1.5 text-sm font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          {it.old ? (
                            <>
                              <s className="mr-2 text-slate-500">${it.old}</s>${it.price}
                            </>
                          ) : (
                            <>${it.price}</>
                          )}
                        </div>
                      </div>
                    </div>

                    {idx !== b.items.length - 1 && (
                      <hr className="mt-5 border-slate-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}