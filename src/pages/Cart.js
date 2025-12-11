import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="container">
          <FaShoppingBag />
          <h2>Your Cart is Empty</h2>
          <p>Add some products to your cart and come back!</p>
          <Link to="/shop" className="shop-now-btn">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="cart-item">
                <Link to={`/product/${item.id}`} className="item-image">
                  <img src={item.image} alt={item.name} />
                </Link>

                <div className="item-details">
                  <Link to={`/product/${item.id}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <div className="item-variants">
                    <span>Size: <strong>{item.selectedSize}</strong></span>
                    <span>Color: <strong>{item.selectedColor}</strong></span>
                  </div>
                  <p className="item-price">₹{item.price}</p>
                </div>

                <div className="item-actions">
                  <div className="quantity-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <FaMinus />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    >
                      <FaPlus />
                    </button>
                  </div>

                  <p className="item-total">₹{item.price * item.quantity}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{getCartTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{getCartTotal() >= 999 ? 'FREE' : '₹50'}</span>
              </div>
              <div className="summary-row">
                <span>Tax (18%)</span>
                <span>₹{Math.round(getCartTotal() * 0.18)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{Math.round(getCartTotal() + (getCartTotal() >= 999 ? 0 : 50) + getCartTotal() * 0.18)}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </button>

            <Link to="/shop" className="continue-shopping">
              Continue Shopping
            </Link>

            {getCartTotal() < 999 && (
              <div className="shipping-notice">
                Add ₹{999 - getCartTotal()} more for free shipping!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
