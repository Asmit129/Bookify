const posts = [
  {
    img: "https://picsum.photos/400/300?random=31",
    category: "Books",
    title: "10 Must-Read Books of the Year: Our Top Picks!",
    desc: "Dive into the world of cutting-edge literature with our latest blog post, where we highlight five essential books.",
  },
  {
    img: "https://picsum.photos/400/300?random=32",
    category: "Books",
    title: "The Fascinating Realm of Science Fiction",
    desc: "Explore the intersection of imagination and reality in our latest blog post. Learn about the innovative narratives.",
  },
  {
    img: "https://picsum.photos/400/300?random=33",
    category: "Books",
    title: "Finding Love in the Pages of a Book",
    desc: "Stay ahead of the curve with our insightful look into the rapidly evolving landscape of romance literature.",
  },
  {
    img: "https://picsum.photos/400/300?random=34",
    category: "Books",
    title: "Reading for Mental Health: How Books Can Heal and Inspire",
    desc: "Discover the therapeutic benefits of reading. Learn about books that can help you stay mentally and emotionally healthy.",
  },
];

export default function LatestPosts() {
  return (
    <section id="latest-posts" className="py-14 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-800">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between animate-fade-in-down">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Latest posts</h3>
          <a
            href="/blogs"
            className="inline-flex w-fit rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all transform hover:scale-105"
          >
            View All
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-stagger">
          {posts.map((p, idx) => (
            <article key={p.title} className="group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={p.img}
                  alt="post"
                  className="h-44 w-full rounded-2xl object-cover transition-transform duration-500 transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300"></div>
              </div>
              <a href="/blogs" className="mt-3 inline-block text-sm text-blue-400 hover:text-blue-300 transition-colors font-semibold">
                {p.category}
              </a>
              <h4 className="mt-1 text-lg font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">
                <a href="/blogs">
                  {p.title}
                </a>
              </h4>
              <p className="mt-2 text-sm text-slate-400">
                {p.desc}{" "}
                <a href="/blogs" className="underline text-blue-400 hover:text-blue-300">
                  Read More
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}