import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchPopup from "../components/SearchPopup.jsx";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      const uniqueCategories = [...new Set(data.map((p) => p.category))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const bestsellersProducts = products.slice(0, 6);
  const newArrivalsProducts = products.slice(6, 12);
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <SearchPopup />

      {/* ============ HERO SECTION ============ */}
      <section className="hero-section" style={{ backgroundImage: "url('https://picsum.photos/1400/600?random=1')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="hero-content">
          <h1 className="font-fraunces" style={{ letterSpacing: "-0.02em" }}>
            Discover Your Next Great Read
          </h1>
          <p className="p1">Curated collection of books from around the world</p>
          <button className="btn-primary" onClick={() => navigate("/shop")}>
            Shop Now
          </button>
        </div>
      </section>

      {/* ============ CATEGORIES SECTION ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "#ffffff" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="font-fraunces c-maroon-1">Shop by Category</h2>
            <p className="c-maroon-3">Browse our handpicked collections</p>
          </div>

          <div className="row">
            {categories.slice(0, 6).map((category, idx) => (
              <div key={idx} className="col-12 col-t-6 col-d-4">
                <div className="category-card" onClick={() => navigate(`/shop?category=${category}`)}>
                  <img 
                    src={`https://picsum.photos/300/200?random=${idx + 2}`}
                    alt={category}
                  />
                  <div className="category-card-overlay">
                    <h3 className="uppercase">{category}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURED BOOKS SECTION ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "#f5f4f2" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="font-fraunces c-maroon-1">Featured Books</h2>
            <p className="c-maroon-3">Hand-selected titles you'll love</p>
          </div>

          <div className="row">
            {featuredProducts.map((product, idx) => (
              <div key={product._id} className="col-12 col-t-6 col-d-3">
                <div className="product-card">
                  <img 
                    src={product.image || `https://picsum.photos/250/350?random=${idx + 10}`}
                    alt={product.name}
                  />
                  <h3 className="font-fraunces">{product.name}</h3>
                  <p className="p2" style={{ color: "#9b7072", marginBottom: "8px" }}>
                    {product.category}
                  </p>
                  <span className="price">${product.price}</span>
                  <button 
                    className="btn-primary" 
                    style={{ width: "100%", textAlign: "center" }}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BESTSELLERS BANNER ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "#f5f4f2" }}>
        <div className="container">
          <div className="row">
            <div className="col-12 col-d-6" style={{ display: "flex", alignItems: "center" }}>
              <div>
                <h2 className="font-fraunces c-maroon-1">Bestselling Titles</h2>
                <p className="p1" style={{ margin: "16px 0", color: "var(--text-secondary)", lineHeight: "1.8" }}>
                  Explore the books that have captured readers' hearts. From timeless classics to contemporary bestsellers, find your next favorite.
                </p>
                <button className="btn-primary" onClick={() => navigate("/shop")}>
                  Shop Bestsellers
                </button>
              </div>
            </div>
            <div className="col-12 col-d-6">
              <img 
                src="https://picsum.photos/400/400?random=100"
                alt="Bestsellers"
                style={{ borderRadius: "8px", width: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ NEW ARRIVALS ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "#ffffff" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="font-fraunces c-maroon-1">New Arrivals</h2>
            <p className="c-maroon-3">Just added to our collection</p>
          </div>

          <div className="row">
            {newArrivalsProducts.map((product, idx) => (
              <div key={product._id} className="col-12 col-t-6 col-d-3">
                <div className="product-card">
                  <img 
                    src={product.image || `https://picsum.photos/250/350?random=${idx + 50}`}
                    alt={product.name}
                  />
                  <h3 className="font-fraunces">{product.name}</h3>
                  <p className="p2" style={{ color: "#9b7072", marginBottom: "8px" }}>
                    {product.category}
                  </p>
                  <span className="price">${product.price}</span>
                  <button 
                    className="btn-secondary" 
                    style={{ width: "100%", textAlign: "center" }}
                    onClick={() => navigate(`/product/${product._id}`)}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURES/BENEFITS SECTION ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "var(--maroon-1)", color: "white" }}>
        <div className="container">
          <div className="row">
            <div className="col-12 col-d-4">
              <div className="feature-card">
                <div style={{ 
                  width: "64px", 
                  height: "64px", 
                  background: "var(--beige-1)", 
                  borderRadius: "50%", 
                  margin: "0 auto 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--maroon-1)",
                  fontSize: "32px"
                }}>
                  📦
                </div>
                <h4 style={{ color: "white" }}>Free Shipping</h4>
                <p style={{ color: "var(--beige-1)" }}>On orders over $50. Fast and reliable delivery.</p>
              </div>
            </div>
            <div className="col-12 col-d-4">
              <div className="feature-card">
                <div style={{ 
                  width: "64px", 
                  height: "64px", 
                  background: "var(--beige-1)", 
                  borderRadius: "50%", 
                  margin: "0 auto 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--maroon-1)",
                  fontSize: "32px"
                }}>
                  🔄
                </div>
                <h4 style={{ color: "white" }}>Easy Returns</h4>
                <p style={{ color: "var(--beige-1)" }}>30-day return policy on all purchases.</p>
              </div>
            </div>
            <div className="col-12 col-d-4">
              <div className="feature-card">
                <div style={{ 
                  width: "64px", 
                  height: "64px", 
                  background: "var(--beige-1)", 
                  borderRadius: "50%", 
                  margin: "0 auto 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--maroon-1)",
                  fontSize: "32px"
                }}>
                  💬
                </div>
                <h4 style={{ color: "white" }}>24/7 Support</h4>
                <p style={{ color: "var(--beige-1)" }}>Customer service always ready to help.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUOTE/TESTIMONIAL SECTION ============ */}
      <section className="section" style={{ paddingTop: "80px", paddingBottom: "80px", textAlign: "center", background: "#f5f4f2" }}>
        <div className="container max-950">
          <h2 className="font-fraunces" style={{ fontSize: "2.5rem", marginBottom: "20px", color: "var(--maroon-1)", letterSpacing: "-0.02em" }}>
            "Every book is a new world."
          </h2>
          <p className="p1" style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: "1.8" }}>
            Discover stories that inspire, educate, and entertain. Our curated collection brings together the finest voices in literature from around the globe.
          </p>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="section" style={{ paddingTop: "60px", paddingBottom: "60px", background: "#ffffff" }}>
        <div className="container">
          <div className="banner-card">
            <h2 className="font-fraunces">Subscribe to Our Newsletter</h2>
            <p>Get the latest book recommendations and exclusive offers delivered to your inbox.</p>
            <div style={{ marginTop: "20px", display: "flex", gap: "10px", justifyContent: "center" }}>
              <input 
                type="email" 
                placeholder="Enter your email..."
                style={{
                  padding: "12px 16px",
                  borderRadius: "20px",
                  border: "none",
                  width: "300px",
                  maxWidth: "100%",
                  fontFamily: "inherit"
                }}
              />
              <button className="btn-secondary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}