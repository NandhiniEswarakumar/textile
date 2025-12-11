import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaCheck, FaTruck, FaUndo } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate('/shop')} className="back-btn">
          Back to Shop
        </button>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-detail-page">
      {showSuccess && (
        <div className="success-notification">
          <FaCheck /> Product added to cart successfully!
        </div>
      )}

      <div className="container">
        <div className="product-detail">
          <div className="product-image-section">
            <div className="main-image">
              <img src={product.image} alt={product.name} />
              {discount > 0 && (
                <span className="discount-badge">{discount}% OFF</span>
              )}
            </div>
          </div>

          <div className="product-info-section">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating">
              <span className="stars">
                <FaStar /> {product.rating}
              </span>
              <span className="reviews">({product.reviews} Reviews)</span>
            </div>

            <div className="product-pricing">
              <span className="current-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="original-price">₹{product.originalPrice}</span>
                  <span className="save-amount">Save ₹{product.originalPrice - product.price}</span>
                </>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-features">
              <h3>Key Features:</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <FaCheck /> {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-options">
              <div className="option-group">
                <label>Size:</label>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <label>Color:</label>
                <div className="color-options">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                <FaShoppingCart /> Add to Cart
              </button>
              <button className="buy-now-btn" onClick={() => {
                handleAddToCart();
                navigate('/cart');
              }}>
                Buy Now
              </button>
            </div>

            <div className="product-guarantees">
              <div className="guarantee-item">
                <FaTruck />
                <span>Free Shipping on orders above ₹999</span>
              </div>
              <div className="guarantee-item">
                <FaUndo />
                <span>7 Days Easy Return & Exchange</span>
              </div>
              <div className="guarantee-item">
                <FaCheck />
                <span>100% Genuine Products</span>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>Related Products</h2>
            <div className="products-grid">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
