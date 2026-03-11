import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const categories = ["Fiction", "Non-Fiction", "Mystery", "Romance", "Science", "History", "Self-Help"];

export default function SearchPopup() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") setOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Expose globally so Header can open it
  useEffect(() => {
    window.__openSearch = () => setOpen(true);
    return () => (window.__openSearch = null);
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/products`);
      const data = await response.json();
      const filtered = data.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered.slice(0, 8));
    } catch (error) {
      console.error("Search error:", error);
    }
    setLoading(false);
  };

  const handleCategoryClick = (category) => {
    navigate(`/shop?category=${category}`);
    setOpen(false);
  };

  const handleResultClick = (productId) => {
    navigate(`/product/${productId}`);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-2000 bg-black/40 backdrop-blur-sm p-4 animate-fade-in-down" onClick={() => setOpen(false)}>
      <div className="mx-auto mt-14 w-full max-w-2xl rounded-2xl bg-white border border-[#e5e0d8] shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-[#e5e0d8] px-5 py-4">
          <h4 className="font-fraunces font-bold text-[#652527]">Search Books</h4>
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-1 text-sm hover:bg-[#f5f4f2] text-[#652527] hover:text-[#e96442] transition-colors"
          >
            Close
          </button>
        </div>

        <div className="p-5">
          <div className="flex gap-2 mb-4">
            <input
              className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 outline-none focus:ring-2 focus:ring-[#652527]/30 focus:border-[#652527] placeholder-[#9b7072]"
              placeholder="Search books, author, category..."
              autoFocus
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <button className="rounded-lg bg-[#652527] hover:bg-[#e96442] px-4 py-3 text-white hover:shadow-lg transition-all transform hover:scale-105">
              🔍
            </button>
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mb-4">
              {loading ? (
                <p className="text-sm text-[#9b7072] py-4">Searching...</p>
              ) : results.length > 0 ? (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {results.map((product) => (
                    <button
                      key={product._id}
                      onClick={() => handleResultClick(product._id)}
                      className="w-full text-left p-3 rounded-lg hover:bg-[#f5f4f2] transition-colors border border-[#e5e0d8] hover:border-[#652527]"
                    >
                      <div className="font-semibold text-[#652527]">{product.name}</div>
                      <div className="text-sm text-[#9b7072]">{product.category} • ${product.price}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#9b7072] py-4">No books found. Try different keywords.</p>
              )}
            </div>
          )}

          <div className="py-4">
            <h5 className="text-sm font-semibold text-[#652527] mb-3">Browse Categories</h5>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => handleCategoryClick(c)}
                  className="rounded-full border border-[#e5e0d8] bg-[#f5f4f2] hover:bg-[#e5e0d8] hover:border-[#652527] px-4 py-2 text-sm text-[#652527] hover:text-[#e96442] transition-all font-medium"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#9b7072] mt-4">
            Tip: Press <b>Ctrl + K</b> to open search, <b>Esc</b> to close
          </p>
        </div>
      </div>
    </div>
  );
}
