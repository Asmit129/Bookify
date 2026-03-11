import { NavLink, Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { useCart } from "../contexts/CartContext.jsx";
import Modal from "./ui/Modal";

function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const navItem = "px-3 py-2 text-sm rounded-xl hover:bg-[#e5e0d8] transition-all duration-200 text-[#652527] hover:text-[#e96442]";
const activeItem = "bg-[#652527] text-white hover:shadow-lg hover:shadow-[#e96442]/50 hover:bg-[#e96442]";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, getTotalPrice, removeFromCart, getTotalItems } = useCart();

  const [authOpen, setAuthOpen] = useState(false);
  const [tab, setTab] = useState("signin");

  const pagesMenu = useMemo(
    () => [
      { label: "About", to: "/about" },
      { label: "Shop", to: "/shop" },
      { label: "Product Detail", to: "/shop" },
      { label: "Cart", to: "/cart" },
      { label: "Checkout", to: "/checkout" },
      { label: "Blog", to: "/blogs" },
      { label: "Contact", to: "/contact" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-1500 bg-white backdrop-blur-sm border-b border-[#e5e0d8]">
      {/* Top info bar (desktop only like your d-none d-md-block) */}
      <div className="hidden border-b border-[#e5e0d8] bg-gradient-to-r from-[#f5f4f2] to-white md:block">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-3 text-center text-sm text-[#652527]">
            <p className="py-2">
              Need any help? Call us <a className="text-[#e96442] hover:text-[#652527] underline" href="#">112233344455</a>
            </p>
            <p className="py-2 border-x border-[#e5e0d8]">
              Summer sale discount off 60% off!{" "}
              <Link className="text-[#e96442] hover:text-[#652527] underline" to="/shop">Shop Now</Link>
            </p>
            <p className="py-2">2-3 business days delivery &amp; free returns</p>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="border-b border-[#e5e0d8]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="h-10 w-auto px-4 py-2 rounded-lg bg-[#652527] text-white font-bold text-base transition-all hover:bg-[#e96442]">
                📚 Bookify
              </div>
            </Link>

            {/* Desktop menu */}
            <div className="hidden items-center gap-1 lg:flex">
              <NavLink to="/" end className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>
                About
              </NavLink>
              <NavLink to="/shop" className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>
                Shop
              </NavLink>
              <NavLink to="/blogs" className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>
                Blogs
              </NavLink>

              {/* Pages dropdown */}
              <div className="relative">
                <button
                  onClick={() => setPagesOpen((s) => !s)}
                  className={`${navItem} flex items-center gap-2`}
                >
                  Pages
                  <span className="text-xs">▾</span>
                </button>
                {pagesOpen && (
                  <div className="absolute left-0 rounded-xl border border-[#e5e0d8] bg-white p-2 shadow-xl mt-1 z-50">
                    {pagesMenu.map((p) => (
                      <NavLink
                        key={p.label}
                        to={p.to}
                        onClick={() => setPagesOpen(false)}
                        className="block rounded-xl px-3 py-2 text-sm text-[#652527] hover:bg-[#e5e0d8] hover:text-[#e96442] transition-colors"
                      >
                        {p.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/contact" className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>
                Contact
              </NavLink>
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-2">
              {/* search */}
              <button
                onClick={() => window.__openSearch?.()}
                className="rounded-xl p-2 hover:bg-[#e5e0d8] text-[#652527] hover:text-[#e96442] transition-colors"
                aria-label="Search"
              >
                <Icon name="search" className="h-5 w-5" />
              </button>

              {/* user modal */}
              <button
                onClick={() => setAuthOpen(true)}
                className="rounded-xl p-2 hover:bg-[#e5e0d8] text-[#652527] hover:text-[#e96442] transition-colors"
                aria-label="Account"
              >
                <Icon name="user" className="h-5 w-5" />
              </button>

              {/* wishlist dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setWishlistOpen((s) => !s);
                    setCartOpen(false);
                  }}
                  className="rounded-xl p-2 hover:bg-[#e5e0d8] text-[#652527] hover:text-[#e96442] transition-colors"
                  aria-label="Wishlist"
                >
                  <Icon name="heart" className="h-5 w-5" />
                </button>

                {wishlistOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#e5e0d8] bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="font-semibold text-[#652527]">Your wishlist</h4>
                      <span className="rounded-full bg-[#652527] px-2 py-0.5 text-xs text-white">2</span>
                    </div>

                    <div className="space-y-3">
                      <WishlistItem title="The Emerald Crown" price="$2000" subtitle="Special discounted price." />
                      <WishlistItem title="The Last Enchantment" price="$400" subtitle="Perfect for enlightened people." />
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#e5e0d8] pt-3">
                      <span className="text-sm font-semibold text-[#652527]">Total (USD)</span>
                      <strong className="text-[#e96442]">$1470</strong>
                    </div>

                    <div className="mt-3 grid gap-2">
                      <button className="rounded-xl bg-[#652527] hover:bg-[#e96442] px-4 py-2 text-sm text-white hover:shadow-lg hover:shadow-[#e96442]/50 transition-all">
                        Add all to cart
                      </button>
                      <Link to="/shop" className="rounded-xl bg-[#e5e0d8] hover:bg-[#bfa2a4] px-4 py-2 text-center text-sm text-[#652527] transition-colors">
                        View cart
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* cart dropdown */}
              <div className="relative">
                <Link
                  to="/cart"
                  className="flex items-center gap-1 rounded-xl p-2 hover:bg-[#e5e0d8] text-[#652527] hover:text-[#e96442] relative transition-colors"
                  aria-label="Cart"
                >
                  <Icon name="cart" className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-1 -right-1 rounded-full bg-red-500 w-5 h-5 flex items-center justify-center text-xs font-bold text-white">
                      {getTotalItems()}
                    </span>
                  )}
                </Link>

                {cartOpen && cartItems.length > 0 && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#e5e0d8] bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="font-semibold text-[#652527]">Your cart</h4>
                      <span className="rounded-full bg-[#652527] px-2 py-0.5 text-xs text-white">
                        {getTotalItems()}
                      </span>
                    </div>

                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div
                          key={item._id}
                          className="flex items-start justify-between gap-3 rounded-lg bg-[#f5f4f2] border border-[#e5e0d8] p-3"
                        >
                          <div className="flex-1">
                            <h5 className="font-semibold text-sm text-[#652527]">{item.name}</h5>
                            <p className="text-xs text-[#9b7072]">Qty: {item.quantity}</p>
                            <button
                              onClick={() => removeFromCart(item._id)}
                              className="mt-1 text-xs font-medium text-red-600 underline hover:text-red-700"
                            >
                              Remove
                            </button>
                          </div>
                          <span className="font-semibold text-[#e96442]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#e5e0d8] pt-3">
                      <span className="text-sm font-semibold text-[#652527]">Total (USD)</span>
                      <strong className="text-[#e96442]">${getTotalPrice().toFixed(2)}</strong>
                    </div>

                    <div className="mt-3 grid gap-2">
                      <Link
                        to="/cart"
                        onClick={() => setCartOpen(false)}
                        className="rounded-lg bg-[#652527] hover:bg-[#e96442] px-4 py-2 text-center text-sm text-white hover:shadow-lg hover:shadow-[#e96442]/50 transition-all"
                      >
                        View Cart
                      </Link>
                      <Link
                        to="/checkout"
                        onClick={() => setCartOpen(false)}
                        className="rounded-lg bg-[#f5f4f2] hover:bg-[#e5e0d8] px-4 py-2 text-center text-sm text-[#652527] border border-[#e5e0d8] transition-colors"
                      >
                        Go to checkout
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen((s) => !s)}
                className="rounded-xl p-2 lg:hidden text-[#652527] hover:text-[#e96442] hover:bg-[#e5e0d8] transition-colors"
                aria-label="Open Menu"
              >
                <Icon name="navbar-icon" className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile menu panel */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-[#e5e0d8] bg-gradient-to-b from-[#f5f4f2] to-white py-3 animate-slide-in-down">
              <div className="flex flex-col gap-2">
                <NavLink to="/" onClick={() => setMobileOpen(false)} className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>Home</NavLink>
                <NavLink to="/about" onClick={() => setMobileOpen(false)} className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>About</NavLink>
                <NavLink to="/shop" onClick={() => setMobileOpen(false)} className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>Shop</NavLink>
                <NavLink to="/blogs" onClick={() => setMobileOpen(false)} className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>Blogs</NavLink>
                <NavLink to="/contact" onClick={() => setMobileOpen(false)} className={({ isActive }) => `${navItem} ${isActive ? activeItem : ""}`}>Contact</NavLink>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Auth Modal (Sign in/Register) */}
      <Modal open={authOpen} onClose={() => setAuthOpen(false)} title="Account">
        <div className="space-y-4">
          <div className="flex justify-center gap-2 border-b border-[#e5e0d8] pb-4">
            <button
              onClick={() => setTab("signin")}
              className={`rounded-lg px-6 py-2.5 text-base font-semibold transition-all ${tab === "signin" ? "bg-[#652527] text-white border-[#652527] border" : "text-[#652527] hover:text-[#e96442] border border-[#e5e0d8]"}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setTab("register")}
              className={`rounded-lg px-6 py-2.5 text-base font-semibold transition-all ${tab === "register" ? "bg-[#652527] text-white border-[#652527] border" : "text-[#652527] hover:text-[#e96442] border border-[#e5e0d8]"}`}
            >
              Register
            </button>
          </div>

          {tab === "signin" ? (
            <form className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-[#652527] mb-2 block">Email Address *</label>
                <input className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527] mb-2 block">Password *</label>
                <input type="password" className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="••••••••" />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-[#652527]">
                  <input type="checkbox" className="accent-[#652527] w-4 h-4" />
                  Remember me
                </label>
                <a href="#" className="font-semibold text-[#e96442] hover:text-[#652527] transition">Forgot Password?</a>
              </div>

              <button type="button" className="w-full rounded-lg bg-[#652527] hover:bg-[#e96442] py-3 text-white hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 font-semibold text-base">
                Sign In
              </button>

              <p className="text-center text-sm text-[#9b7072]">New customer? <button type="button" onClick={() => setTab("register")} className="text-[#652527] font-semibold hover:text-[#e96442] transition">Create an account</button></p>
            </form>
          ) : (
            <form className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-[#652527] mb-2 block">First Name *</label>
                  <input className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="John" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#652527] mb-2 block">Last Name *</label>
                  <input className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527] mb-2 block">Email Address *</label>
                <input className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527] mb-2 block">Password *</label>
                <input type="password" className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="••••••••" />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527] mb-2 block">Confirm Password *</label>
                <input type="password" className="w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072] transition" placeholder="••••••••" />
              </div>

              <label className="flex items-start gap-2 text-sm text-[#652527]">
                <input type="checkbox" className="accent-[#652527] w-4 h-4 mt-1" />
                <span>I agree to the <a href="#" className="text-[#e96442] hover:underline">Terms & Conditions</a></span>
              </label>

              <button type="button" className="w-full rounded-lg bg-[#652527] hover:bg-[#e96442] py-3 text-white hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 font-semibold text-base">
                Create Account
              </button>

              <p className="text-center text-sm text-[#9b7072]">Already have an account? <button type="button" onClick={() => setTab("signin")} className="text-[#652527] font-semibold hover:text-[#e96442] transition">Sign in</button></p>
            </form>
          )}
        </div>
      </Modal>>
              <div>
                <label className="text-sm font-semibold text-[#652527]">Full Name *</label>
                <input className="mt-2 w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072]" placeholder="Your Full Name" />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527]">Email Address *</label>
                <input className="mt-2 w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072]" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#652527]">Password *</label>
                <input type="password" className="mt-2 w-full rounded-lg border border-[#e5e0d8] bg-[#f5f4f2] text-[#1a1a1a] px-4 py-3 focus:border-[#652527] focus:ring-2 focus:ring-[#652527]/20 placeholder-[#9b7072]" placeholder="••••••••" />
              </div>

              <label className="flex items-start gap-2 text-sm text-[#652527]">
                <input type="checkbox" className="accent-[#652527] mt-1" />
                I agree to the <a href="#" className="font-semibold text-[#e96442] hover:text-[#652527] underline">Terms & Conditions</a> and <a href="#" className="font-semibold text-[#e96442] hover:text-[#652527] underline">Privacy Policy</a>
              </label>

              <button type="button" className="w-full rounded-lg bg-[#652527] hover:bg-[#e96442] py-3 text-white hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 font-semibold">
                Create Account
              </button>

              <p className="text-center text-sm text-[#9b7072]">Already have an account? <a href="#" className="text-[#652527] font-semibold hover:text-[#e96442]">Sign in here</a></p>
            </form>
          )}
        </div>
      </Modal>
    </header>
  );
}

function WishlistItem({ title, subtitle, price }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg bg-[#f5f4f2] p-3 border border-[#e5e0d8]">
      <div>
        <h5 className="font-semibold text-[#652527]">{title}</h5>
        <p className="text-xs text-[#9b7072]">{subtitle}</p>
        <button className="mt-2 text-sm font-medium text-[#e96442] underline hover:text-[#652527]">Add to cart</button>
      </div>
      <span className="font-semibold text-[#e96442]">{price}</span>
    </div>
  );
}

function CartItem({ title, subtitle, price }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-lg bg-[#f5f4f2] p-3 border border-[#e5e0d8]">
      <div>
        <h5 className="font-semibold text-[#652527]">{title}</h5>
        <p className="text-xs text-[#9b7072]">{subtitle}</p>
      </div>
      <span className="font-semibold text-[#e96442]">{price}</span>
    </div>
  );
}
``