import React from 'react';
import { Link } from 'react-router-dom';
import { FaTruck, FaUndo, FaLock, FaHeadset } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import shirt2 from '../assests/shirt2.jpg';
import towel9 from '../assests/towel9.jpg';
import towel10 from '../assests/towel10.jpg';
import './Home.css';

const Home = () => {
  const towelProducts = products.filter(p => p.category === 'towels').slice(0, 4);
  const kidsProducts = products.filter(p => p.category === 'kids').slice(0, 4);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Premium Textiles for Your Family</h1>
          <p className="hero-subtitle">Discover our exclusive collection of luxury towels and kids clothing</p>
          <Link to="/shop" className="hero-btn">Shop Now</Link>
        </div>
        <div className="hero-image">
          <img src={shirt2} alt="Shopping" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <div>
            <FaTruck />
          </div>
          <h3>Free Shipping</h3>
          <p>On orders above ₹999</p>
        </div>
        <div className="feature-card">
          <div>
            <FaUndo />
          </div>
          <h3>Easy Returns</h3>
          <p>7 days return policy</p>
        </div>
        <div className="feature-card">
          <div>
            <FaLock />
          </div>
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-card">
          <div>
            <FaHeadset />
          </div>
          <h3>24/7 Support</h3>
          <p>Dedicated customer service</p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          <Link to="/shop?category=towels" className="category-card">
            <img src={towel9} alt="Towels" />
            <div className="category-overlay">
              <h3>Premium Towels</h3>
              <p>Explore Collection</p>
            </div>
          </Link>
          <Link to="/shop?category=kids" className="category-card">
            <img src={towel10} alt="Kids Clothing" />
            <div className="category-overlay">
              <h3>Kids Clothing</h3>
              <p>Explore Collection</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Towels Section */}
      <section className="products-section">
        <h2 className="section-title">Premium Towels Collection</h2>
        <div className="products-grid">
          {towelProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <Link to="/shop?category=towels" className="view-all">View All Towels</Link>
        </div>
      </section>

      {/* Kids Collection */}
      <section className="products-section">
        <h2 className="section-title">Kids Fashion Collection</h2>
        <div className="products-grid">
          {kidsProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div style={{ textAlign: 'center' }}>
          <Link to="/shop?category=kids" className="view-all">View All Kids Wear</Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <p>Get updates on new arrivals and special offers</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </section>
    </div>
  );
};

export default Home;
