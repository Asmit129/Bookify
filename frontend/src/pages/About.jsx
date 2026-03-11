export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-4 text-4xl font-bold text-[#652527]">About Bookify</h1>
          <p className="text-lg text-[#9b7072]">Your destination for quality books and literary discovery</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-12 md:grid-cols-2 mb-16">
          {/* About Content */}
          <div>
            <h2 className="mb-4 text-3xl font-bold text-[#652527]">Who We Are</h2>
            <p className="mb-4 text-[#1a1a1a] leading-relaxed">
              Bookify is a curated online bookstore dedicated to connecting readers with exceptional literature across all genres. We believe every reader deserves access to quality books that inspire, educate, and entertain.
            </p>
            <p className="mb-4 text-[#1a1a1a] leading-relaxed">
              Founded with a passion for books and reading, we hand-select each title in our collection to ensure the highest standards of quality and relevance to our diverse customer base.
            </p>
            <p className="text-[#1a1a1a] leading-relaxed">
              Whether you're looking for a bestseller, a hidden gem, or expanding your literary horizons, Bookify is here to help you find your next great read.
            </p>
          </div>

          {/* Stats */}
          <div className="space-y-6">
            <div className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6">
              <h3 className="text-2xl font-bold text-[#e96442] mb-2">10,000+</h3>
              <p className="text-[#652527] font-semibold">Books in Stock</p>
              <p className="text-sm text-[#9b7072]">Across multiple genres and categories</p>
            </div>
            <div className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6">
              <h3 className="text-2xl font-bold text-[#e96442] mb-2">50,000+</h3>
              <p className="text-[#652527] font-semibold">Happy Readers</p>
              <p className="text-sm text-[#9b7072]">Satisfied customers worldwide</p>
            </div>
            <div className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6">
              <h3 className="text-2xl font-bold text-[#e96442] mb-2">7 Years</h3>
              <p className="text-[#652527] font-semibold">In Operation</p>
              <p className="text-sm text-[#9b7072]">Serving book lovers since 2017</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="border-t border-[#e5e0d8] py-12">
          <h2 className="mb-8 text-3xl font-bold text-[#652527]">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 inline-block rounded-full bg-[#f5f4f2] p-4">
                <span className="text-4xl">📚</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#652527]">Quality</h3>
              <p className="text-[#9b7072]">We curate only the best books to ensure exceptional reading experiences</p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-block rounded-full bg-[#f5f4f2] p-4">
                <span className="text-4xl">🤝</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#652527]">Community</h3>
              <p className="text-[#9b7072]">We foster a community of passionate readers and literary enthusiasts</p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-block rounded-full bg-[#f5f4f2] p-4">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#652527]">Accessibility</h3>
              <p className="text-[#9b7072]">We make quality literature accessible to readers everywhere</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}