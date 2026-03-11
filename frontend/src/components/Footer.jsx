import { Link } from "react-router-dom";

function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer id="footer" className="py-16 bg-white border-t border-[#e5e0d8]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5 mb-12">
            {/* Brand */}
            <div className="">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-[#652527] text-white font-bold text-lg flex items-center justify-center">
                  📚
                </div>
                <h3 className="font-fraunces text-xl text-[#652527] font-bold">Bookify</h3>
              </div>
              <p className="text-sm text-[#666666] mb-4 leading-relaxed">
                Discover incredible books and stories. Your ultimate destination for literary excellence and endless reading pleasure.
              </p>

              <div className="mt-6">
                <p className="text-xs uppercase text-[#9b7072] font-semibold mb-3 tracking-wider">Follow Us</p>
                <ul className="flex gap-3">
                  {["facebook", "instagram", "twitter", "linkedin"].map((s) => (
                    <li key={s}>
                      <a
                        href="#"
                        className="grid h-10 w-10 place-items-center rounded-lg border border-[#e5e0d8] hover:bg-[#f5f4f2] hover:border-[#652527] transition-all text-[#652527]"
                        aria-label={s}
                      >
                        <Icon name={s} className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h5 className="mb-4 font-fraunces font-bold text-[#652527]">Quick Links</h5>
              <ul className="space-y-2">
                <li><Link to="/" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Home</Link></li>
                <li><Link to="/shop" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Shop</Link></li>
                <li><Link to="/about" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">About</Link></li>
                <li><Link to="/blogs" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Help & Support */}
            <div>
              <h5 className="mb-4 font-fraunces font-bold text-[#652527]">Help & Support</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Track Order</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Returns</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Shipping</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">FAQs</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h5 className="mb-4 font-fraunces font-bold text-[#652527]">Categories</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Fiction</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Non-Fiction</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Mystery</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Romance</a></li>
                <li><a href="#" className="text-sm text-[#666666] hover:text-[#652527] transition-colors">Science</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h5 className="mb-4 font-fraunces font-bold text-[#652527]">Get in Touch</h5>
              <ul className="space-y-3">
                <li>
                  <p className="text-xs uppercase text-[#9b7072] font-semibold tracking-wider mb-1">Email</p>
                  <a href="mailto:support@bookify.com" className="text-sm text-[#652527] hover:text-[#e96442] transition-colors">
                    support@bookify.com
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase text-[#9b7072] font-semibold tracking-wider mb-1">Phone</p>
                  <a href="tel:+1234567890" className="text-sm text-[#652527] hover:text-[#e96442] transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <hr className="border-[#e5e0d8] my-8" />

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="text-sm text-[#666666]">
              <p>&copy; {currentYear} Bookify. All rights reserved. | <a href="#" className="text-[#652527] hover:text-[#e96442]">Terms & Conditions</a></p>
            </div>

            <div className="flex gap-4">
              <p className="text-xs text-[#9b7072] uppercase tracking-wide font-semibold">We Accept:</p>
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1 border border-[#e5e0d8] rounded-lg text-[#652527] font-semibold">VISA</span>
                <span className="text-xs px-3 py-1 border border-[#e5e0d8] rounded-lg text-[#652527] font-semibold">MC</span>
                <span className="text-xs px-3 py-1 border border-[#e5e0d8] rounded-lg text-[#652527] font-semibold">AMEX</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}