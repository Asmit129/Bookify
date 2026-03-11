import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="mb-4 text-4xl font-bold text-[#652527]">Contact Us</h1>
          <p className="text-lg text-[#9b7072]">We'd love to hear from you. Get in touch with us today.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Contact Information */}
          <div>
            <h2 className="mb-8 text-3xl font-bold text-[#652527]">Get in Touch</h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5f4f2]">
                    <span className="text-xl">📍</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#652527]">Address</h3>
                  <p className="mt-1 text-[#9b7072]">123 Book Street<br />Library City, LB 12345<br />United States</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5f4f2]">
                    <span className="text-xl">📞</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#652527]">Phone</h3>
                  <p className="mt-1 text-[#9b7072]">+1 (555) 123-4567<br />Mon-Fri, 9AM-6PM EST</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5f4f2]">
                    <span className="text-xl">📧</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#652527]">Email</h3>
                  <p className="mt-1 text-[#9b7072]">support@bookify.com<br />We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5f4f2]">
                    <span className="text-xl">💬</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#652527]">Live Chat</h3>
                  <p className="mt-1 text-[#9b7072]">Available on our website<br />Quick answers to your questions</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] p-8">
              {submitted && (
                <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4 text-green-700 flex items-start gap-2">
                  <span className="text-xl mt-0.5">✓</span>
                  <div>
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm">We'll get back to you soon.</p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-[#652527] mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#e5e0d8] rounded-lg bg-white px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#652527] mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#e5e0d8] rounded-lg bg-white px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#652527] mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#e5e0d8] rounded-lg bg-white px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#652527] mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full border border-[#e5e0d8] rounded-lg bg-white px-4 py-2.5 text-[#1a1a1a] placeholder-[#9b7072] focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 transition resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#652527] hover:bg-[#e96442] px-6 py-3 text-white font-bold transition-all transform hover:scale-105 active:scale-95"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}