import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api.js';
import { useCart } from '../contexts/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getProduct(id);
        setProduct(response.data.product);
      } catch (err) {
        setError('Failed to load product');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#652527] mb-4"></div>
          <p className="text-lg text-[#9b7072]">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <p className="text-lg text-red-600 mb-4">{error || 'Book not found'}</p>
          <button
            onClick={() => navigate('/shop')}
            className="inline-block rounded-lg bg-[#652527] hover:bg-[#e96442] text-white font-semibold px-6 py-3 transition"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <button
          onClick={() => navigate('/shop')}
          className="mb-6 text-[#652527] hover:text-[#e96442] font-semibold transition flex items-center gap-1"
        >
          ← Back to Shop
        </button>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Image Gallery */}
          <div>
            <div className="flex items-center justify-center rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-8 mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="h-auto max-w-full object-cover max-h-96"
              />
            </div>
            {product.images && product.images.length > 0 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.slice(0, 4).map((img, idx) => (
                  <div key={idx} className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-2 cursor-pointer hover:border-[#652527] transition">
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-20 object-cover rounded" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="mb-3 text-4xl font-bold text-[#652527]">{product.name}</h1>

            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block rounded-full bg-[#f5f4f2] border border-[#e5e0d8] px-4 py-2 text-sm font-semibold text-[#652527]">
                {product.category}
              </span>
            </div>

            {/* Rating */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex text-[#e96442] text-lg">
                {'★'.repeat(Math.floor(product.rating))}
              </div>
              <span className="text-sm text-[#9b7072]">
                ({product.reviews || 0} customer reviews)
              </span>
            </div>

            {/* Price Section */}
            <div className="mb-6 pb-6 border-b border-[#e5e0d8]">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-4xl font-bold text-[#652527]">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-[#9b7072] line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="rounded-lg bg-[#e96442] text-white px-3 py-1 text-sm font-bold">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>
              {product.isLimitedOffer && (
                <p className="text-sm text-[#e96442] font-semibold">⏰ Limited time offer</p>
              )}
            </div>

            {/* Description */}
            <p className="mb-6 text-[#1a1a1a] leading-relaxed">{product.description}</p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <p className="text-sm text-green-600 font-semibold flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-600"></span>
                  In Stock ({product.stock} available)
                </p>
              ) : (
                <p className="text-sm text-red-600 font-semibold flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-red-600"></span>
                  Out of Stock
                </p>
              )}
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="mb-8 flex items-center gap-4">
                <label className="font-semibold text-[#652527]">Quantity:</label>
                <div className="flex items-center border border-[#e5e0d8] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2.5 text-[#652527] hover:bg-[#f5f4f2] font-bold text-lg transition"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20 border-0 px-4 py-2.5 text-center font-semibold text-[#652527]"
                    min="1"
                    max={product.stock}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-2.5 text-[#652527] hover:bg-[#f5f4f2] font-bold text-lg transition"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full rounded-lg px-6 py-4 font-bold text-white transition-all transform hover:scale-105 active:scale-95 mb-3 text-lg ${
                addedToCart
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-[#652527] hover:bg-[#e96442] disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>

            {/* Success Message */}
            {addedToCart && (
              <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 flex items-center gap-2">
                <span className="text-xl">✓</span>
                <span>Book added to cart successfully!</span>
              </div>
            )}

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-[#e5e0d8] space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[#652527] text-xl mt-1">📦</span>
                <div>
                  <p className="font-semibold text-[#652527]">Free Shipping</p>
                  <p className="text-sm text-[#9b7072]">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#652527] text-xl mt-1">↩️</span>
                <div>
                  <p className="font-semibold text-[#652527]">Easy Returns</p>
                  <p className="text-sm text-[#9b7072]">30-day return policy</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#652527] text-xl mt-1">✓</span>
                <div>
                  <p className="font-semibold text-[#652527]">Secure Payment</p>
                  <p className="text-sm text-[#9b7072]">100% secure transactions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
