import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../services/api.js';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await orderAPI.getOrder(orderId);
        setOrder(response.data.order);
      } catch (err) {
        setError('Failed to load order details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#652527] mb-4"></div>
          <p className="text-lg text-[#9b7072]">Loading your order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <p className="text-lg text-red-600 mb-4">{error || 'Order not found'}</p>
          <Link
            to="/shop"
            className="inline-block rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-white font-semibold transition"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Success Message */}
        <div className="mb-12 rounded-lg bg-green-50 border border-green-200 p-8 text-center">
          <div className="mb-4 text-6xl">✓</div>
          <h1 className="mb-2 text-4xl font-bold text-[#652527]">Order Confirmed!</h1>
          <p className="text-[#9b7072]">
            Thank you for your purchase. Your order has been successfully placed and will be shipped soon.
          </p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Order Number */}
          <section className="rounded-lg border border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white p-6">
            <h2 className="mb-3 text-lg font-bold text-[#652527]">Order Number</h2>
            <p className="text-3xl font-bold text-[#e96442]">#{order.orderNumber}</p>
            <p className="text-sm text-[#9b7072] mt-2">
              Confirmation email has been sent to: <span className="font-semibold text-[#652527]">{order.customer.email}</span>
            </p>
          </section>

          {/* Customer Info */}
          <section className="rounded-lg border border-[#e5e0d8] bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-[#652527]">Customer Information</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#9b7072] uppercase mb-1">Name</p>
                <p className="font-semibold text-[#1a1a1a]">{order.customer.name}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#9b7072] uppercase mb-1">Email</p>
                <p className="font-semibold text-[#1a1a1a]">{order.customer.email}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs font-semibold text-[#9b7072] uppercase mb-1">Phone</p>
                <p className="font-semibold text-[#1a1a1a]">{order.customer.phone}</p>
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="rounded-lg border border-[#e5e0d8] bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-[#652527]">Shipping Address</h2>
            <p className="text-[#1a1a1a]">{order.address.street}</p>
            <p className="text-[#1a1a1a]">
              {order.address.city}, {order.address.state} {order.address.zipCode}
            </p>
            <p className="text-[#1a1a1a]">{order.address.country}</p>
          </section>

          {/* Order Items */}
          <section className="rounded-lg border border-[#e5e0d8] bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-[#652527]">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex gap-4 border-b border-[#e5e0d8] pb-4 last:border-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#652527]">{item.name}</h3>
                    <p className="text-sm text-[#9b7072]">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#e96442]">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Order Summary */}
          <section className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-6">
            <h2 className="mb-4 text-lg font-bold text-[#652527]">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-[#9b7072]">Subtotal</span>
                <span className="font-semibold text-[#1a1a1a]">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9b7072]">Shipping</span>
                <span className="font-semibold text-[#1a1a1a]">${order.shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pb-3 border-b border-[#e5e0d8]">
                <span className="text-[#9b7072]">Tax</span>
                <span className="font-semibold text-[#1a1a1a]">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span className="font-bold text-[#652527]">Total</span>
                <span className="text-2xl font-bold text-[#e96442]">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </section>

          {/* Order Status */}
          <section className="rounded-lg border border-[#e5e0d8] bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-[#652527]">Order Status</h2>
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[#e96442]"></div>
              <span className="capitalize font-semibold text-[#652527]">{order.status}</span>
            </div>
            <p className="mt-3 text-sm text-[#9b7072]">
              Order placed on {new Date(order.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </section>

          {/* Actions */}
          <div className="flex gap-4 mt-8">
            <Link
              to="/shop"
              className="flex-1 rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] hover:bg-white text-[#652527] px-6 py-3 text-center font-bold transition-all"
            >
              Continue Shopping
            </Link>
            <button
              onClick={() => window.print()}
              className="flex-1 rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-center font-bold text-white transition-all"
            >
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
