import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api.js';
import { useCart } from '../contexts/CartContext.jsx';

export default function Shop() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter and pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [addedItems, setAddedItems] = useState({});

  const ITEMS_PER_PAGE = 12;

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await productAPI.getCategories();
        setCategories(response.data.categories);
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };

    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productAPI.getProducts(
          currentPage,
          ITEMS_PER_PAGE,
          selectedCategory,
          searchQuery,
          sortBy
        );
        setProducts(response.data.products);
        setTotalPages(response.data.pagination.pages);
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    // Reset to page 1 when filters change
    if (currentPage === 1) {
      fetchProducts();
    } else {
      setCurrentPage(1);
    }
  }, [selectedCategory, searchQuery, sortBy]);

  // Fetch products on page change
  useEffect(() => {
    if (currentPage > 1) {
      const fetchProducts = async () => {
        try {
          setLoading(true);
          const response = await productAPI.getProducts(
            currentPage,
            ITEMS_PER_PAGE,
            selectedCategory,
            searchQuery,
            sortBy
          );
          setProducts(response.data.products);
        } catch (err) {
          setError('Failed to load products');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      fetchProducts();
    }
  }, [currentPage]);

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setAddedItems({ ...addedItems, [product._id]: true });
    setTimeout(() => {
      setAddedItems((prev) => {
        const updated = { ...prev };
        delete updated[product._id];
        return updated;
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-2 text-4xl font-bold text-[#652527]">Our Books Collection</h1>
          <p className="text-[#9b7072]">Discover our curated selection of books from various categories</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-6 bg-[#f5f4f2] p-6 rounded-lg">
              {/* Search */}
              <div>
                <label className="block text-sm font-semibold text-[#652527] mb-2">
                  Search Books
                </label>
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-sm text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold text-[#652527] mb-3">
                  Categories
                </label>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      value="all"
                      checked={selectedCategory === 'all'}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-4 h-4 accent-[#652527]"
                    />
                    <span className="text-sm text-[#1a1a1a] group-hover:text-[#652527] transition">All Categories</span>
                  </label>
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4 accent-[#652527]"
                      />
                      <span className="text-sm text-[#1a1a1a] group-hover:text-[#652527] transition">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-semibold text-[#652527] mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-sm text-[#1a1a1a] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                >
                  <option value="">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-3">
            {error && (
              <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center py-12">
                <p className="text-[#9b7072]">Loading books...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-[#9b7072]">No books found. Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => (
                    <div
                      key={product._id}
                      className="group rounded-lg border border-[#e5e0d8] overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-[#e96442] bg-white"
                    >
                      {/* Image */}
                      <Link
                        to={`/product/${product._id}`}
                        className="block relative overflow-hidden bg-[#f5f4f2] h-64"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        {product.discount > 0 && (
                          <div className="absolute top-3 right-3 rounded-full bg-[#e96442] px-3 py-1 text-sm font-bold text-white shadow-lg">
                            -{product.discount}%
                          </div>
                        )}
                        {product.isFeatured && (
                          <div className="absolute top-3 left-3 rounded-full bg-[#652527] px-3 py-1 text-xs font-bold text-white shadow-lg">
                            Featured
                          </div>
                        )}
                      </Link>

                      {/* Content */}
                      <div className="p-4">
                        <Link
                          to={`/product/${product._id}`}
                          className="text-sm font-semibold text-[#652527] hover:text-[#e96442] line-clamp-2 transition"
                        >
                          {product.name}
                        </Link>

                        {/* Category */}
                        <p className="mt-1 text-xs text-[#9b7072]">{product.category}</p>

                        {/* Rating */}
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex text-[#e96442] text-sm">
                            {'★'.repeat(Math.floor(product.rating))}
                          </div>
                          <span className="text-xs text-[#9b7072]">
                            ({product.reviews || 0} reviews)
                          </span>
                        </div>

                        {/* Price */}
                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-lg font-bold text-[#652527]">
                            ${product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-[#9b7072] line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>

                        {/* Stock Status */}
                        <div className="mt-3">
                          {product.stock > 0 ? (
                            <span className="text-xs text-green-600 font-semibold">
                              ✓ In Stock
                            </span>
                          ) : (
                            <span className="text-xs text-red-600 font-semibold">
                              Out of Stock
                            </span>
                          )}
                        </div>

                        {/* Buttons */}
                        <div className="mt-4 space-y-2">
                          <button
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stock === 0}
                            className={`w-full rounded-lg px-4 py-2.5 text-sm font-bold text-white transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                              addedItems[product._id]
                                ? 'bg-green-600 hover:bg-green-700'
                                : 'bg-[#652527] hover:bg-[#e96442] shadow-md hover:shadow-lg'
                            }`}
                          >
                            {addedItems[product._id] ? '✓ Added to Cart' : 'Add to Cart'}
                          </button>
                          <Link
                            to={`/product/${product._id}`}
                            className="block w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] hover:border-[#652527] hover:bg-white px-4 py-2.5 text-center text-sm font-bold text-[#652527] transition-all"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center gap-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-lg border border-[#e5e0d8] hover:border-[#652527] bg-white hover:bg-[#f5f4f2] px-4 py-2 font-semibold text-[#652527] transition disabled:opacity-50"
                    >
                      ← Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`rounded-lg px-4 py-2 font-semibold transition ${
                          currentPage === page
                            ? 'bg-[#652527] text-white shadow-lg'
                            : 'border border-[#e5e0d8] hover:border-[#652527] bg-white hover:bg-[#f5f4f2] text-[#652527]'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-[#e5e0d8] hover:border-[#652527] bg-white hover:bg-[#f5f4f2] px-4 py-2 font-semibold text-[#652527] transition disabled:opacity-50"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}