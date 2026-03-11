import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="mb-2 text-4xl font-bold text-[#652527]">Shopping Cart</h1>
          <p className="mb-2 text-[#9b7072]">Your cart is empty</p>
          <p className="mb-6 text-sm text-[#9b7072]">Add some books to get started!</p>
          <Link
            to="/shop"
            className="inline-block rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-white font-semibold hover:shadow-lg transition-all transform hover:scale-105"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-2 text-4xl font-bold text-[#652527]">Shopping Cart</h1>
          <p className="text-[#9b7072]">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-4 border border-[#e5e0d8] rounded-lg p-4 bg-white hover:border-[#652527] hover:shadow-lg transition-all"
                >
                  {/* Product Image */}
                  <div className="h-24 w-24 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover rounded border border-[#e5e0d8]"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-bold text-[#652527] text-lg">{item.name}</h3>
                    <p className="text-sm text-[#e96442] font-semibold">${item.price}</p>

                    {/* Quantity Control */}
                    <div className="mt-4 flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="rounded border border-[#e5e0d8] bg-[#f5f4f2] text-[#652527] hover:border-[#652527] hover:bg-white px-2.5 py-1.5 font-semibold transition-colors"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item._id, Math.max(1, parseInt(e.target.value) || 1))
                        }
                        className="w-12 border border-[#e5e0d8] bg-[#f5f4f2] text-[#652527] rounded px-2.5 py-1.5 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-[#652527]/30 focus:border-[#652527]"
                        min="1"
                      />
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="rounded border border-[#e5e0d8] bg-[#f5f4f2] text-[#652527] hover:border-[#652527] hover:bg-white px-2.5 py-1.5 font-semibold transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Subtotal and Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-bold text-[#e96442] text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-sm text-red-600 hover:text-red-700 underline font-medium transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              className="mt-6 text-red-600 hover:text-red-700 underline text-sm font-medium transition-colors"
            >
              Clear All Items
            </button>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6 sticky top-24">
            <h2 className="mb-6 text-2xl font-bold text-[#652527]">Order Summary</h2>

            <div className="space-y-3 border-b border-[#e5e0d8] pb-4">
              <div className="flex justify-between">
                <span className="text-[#9b7072]">Subtotal</span>
                <span className="font-semibold text-[#1a1a1a]">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9b7072]">Shipping</span>
                <span className="font-semibold text-[#1a1a1a]">$9.99</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9b7072]">Tax (10%)</span>
                <span className="font-semibold text-[#1a1a1a]">${(getTotalPrice() * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between mb-6 pt-4">
              <span className="font-bold text-[#652527] text-lg">Total</span>
              <span className="text-2xl font-bold text-[#e96442]">
                ${(getTotalPrice() + 9.99 + getTotalPrice() * 0.1).toFixed(2)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block w-full rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-center font-bold text-white hover:shadow-lg transition-all transform hover:scale-105"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="mt-3 block w-full rounded-lg border border-[#e5e0d8] bg-white hover:bg-[#f5f4f2] px-6 py-3 text-center font-bold text-[#652527] hover:border-[#652527] transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
