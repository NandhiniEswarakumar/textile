import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>TextileHub</h3>
            <p>Your one-stop destination for premium quality towels and kids clothing. We bring comfort and style together.</p>
            <div className="social-icons">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/shop?category=towels">Towels</Link></li>
              <li><Link to="/shop?category=kids">Kids Clothing</Link></li>
              <li><Link to="/shop">All Products</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Return & Exchange</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="contact-info">
              <li>
                <FaPhone />
                <span>+91 9876543210</span>
              </li>
              <li>
                <FaEnvelope />
                <span>info@textilehub.com</span>
              </li>
              <li>
                <FaMapMarkerAlt />
                <span>123 Textile Street, Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 TextileHub. All rights reserved.</p>
          <div className="payment-methods">
            <span>We Accept:</span>
            <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" />
            <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/paytm.png" alt="Paytm" />
            <img src="https://img.icons8.com/color/48/google-pay-india.png" alt="GPay" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
