import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} loading="lazy" />
          {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        
        <div className="product-rating">
          <span className="rating-stars">
            <FaStar /> {product.rating}
          </span>
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="product-price">
          <span className="current-price">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
        </div>

        <Link to={`/product/${product.id}`} className="view-details-btn">
          <FaShoppingCart /> View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
