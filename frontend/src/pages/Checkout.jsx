import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';
import { orderAPI } from '../services/api.js';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    // Customer Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Address
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    // Payment
    paymentMethod: 'card',
  });

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/shop');
    }
  }, [cartItems, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const subtotal = getTotalPrice();
      const tax = subtotal * 0.1;
      const shipping = 10;
      const total = subtotal + tax + shipping;

      const orderData = {
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
        },
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        items: cartItems.map((item) => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        shipping,
        total: parseFloat(total.toFixed(2)),
        paymentMethod: formData.paymentMethod,
      };

      const response = await orderAPI.createOrder(orderData);
      const order = response.data.order;

      // Clear cart and navigate to confirmation
      clearCart();
      navigate(`/order-confirmation/${order._id}`);
    } catch (err) {
      console.error('Order creation error:', err);
      setError(err.response?.data?.message || 'Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return null;
  }

  const subtotal = getTotalPrice();
  const tax = subtotal * 0.1;
  const shipping = 9.99;
  const total = subtotal + tax + shipping;

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-2 text-4xl font-bold text-[#652527]">Checkout</h1>
          <p className="text-[#9b7072]">Complete your order securely</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4 text-red-700 flex items-start gap-3">
            <span className="text-xl mt-1">⚠️</span>
            <div>{error}</div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <section className="border border-[#e5e0d8] rounded-lg p-6 bg-white">
              <h2 className="mb-4 text-2xl font-bold text-[#652527]">Customer Information</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="md:col-span-2 border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="md:col-span-2 border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
              </div>
            </section>

            {/* Shipping Address */}
            <section className="border border-[#e5e0d8] rounded-lg p-6 bg-white">
              <h2 className="mb-4 text-2xl font-bold text-[#652527]">Shipping Address</h2>
              <div className="grid gap-4">
                <input
                  type="text"
                  name="street"
                  placeholder="Street Address"
                  value={formData.street}
                  onChange={handleChange}
                  required
                  className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State/Province"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="Zip Code"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                    className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                  />
                  <input
                    type="text"
                    name="country"
                    placeholder="Country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="border border-[#e5e0d8] rounded-lg bg-[#f5f4f2] px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="border border-[#e5e0d8] rounded-lg p-6 bg-white">
              <h2 className="mb-4 text-2xl font-bold text-[#652527]">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { value: 'card', label: 'Credit/Debit Card' },
                  { value: 'paypal', label: 'PayPal' },
                  { value: 'bank_transfer', label: 'Bank Transfer' },
                ].map((method) => (
                  <label key={method.value} className="flex items-center gap-3 cursor-pointer group p-3 rounded-lg hover:bg-[#f5f4f2] transition">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={formData.paymentMethod === method.value}
                      onChange={handleChange}
                      className="w-4 h-4 accent-[#652527]"
                    />
                    <span className="text-[#1a1a1a] group-hover:text-[#652527] font-medium transition">{method.label}</span>
                  </label>
                ))}
              </div>
            </section>

            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-lg px-6 py-3 font-bold text-white transition-all transform hover:scale-105 active:scale-95 text-lg ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#652527] hover:bg-[#e96442] shadow-lg hover:shadow-xl'
              }`}
            >
              {loading ? 'Processing Order...' : 'Place Order'}
            </button>
          </form>

          {/* Order Summary */}
          <div className="h-fit rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6 sticky top-24">
            <h2 className="mb-6 text-2xl font-bold text-[#652527]">Order Summary</h2>

            {/* Cart Items */}
            <div className="mb-6 max-h-64 overflow-y-auto space-y-2 border-b border-[#e5e0d8] pb-4">
              {cartItems.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span className="text-[#9b7072]">
                    {item.name} <span className="text-[#652527] font-semibold">×{item.quantity}</span>
                  </span>
                  <span className="font-semibold text-[#652527]">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9b7072]">Subtotal</span>
                <span className="text-[#1a1a1a] font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9b7072]">Shipping</span>
                <span className="text-[#1a1a1a] font-semibold">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm border-b border-[#e5e0d8] pb-3">
                <span className="text-[#9b7072]">Tax (10%)</span>
                <span className="text-[#1a1a1a] font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="font-bold text-[#652527]">Total</span>
                <span className="text-2xl font-bold text-[#e96442]">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Security Info */}
            <div className="mt-6 pt-6 border-t border-[#e5e0d8] flex items-start gap-2 text-xs text-[#9b7072]">
              <span className="text-sm mt-1">🔒</span>
              <span>Your payment information is secure and encrypted. We never store your full card details.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
