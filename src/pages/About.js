import React from 'react';
import { FaAward, FaUsers, FaShieldAlt, FaLeaf } from 'react-icons/fa';
import towel11 from '../assests/towel4.jpg';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About TextileHub</h1>
          <p>Your trusted partner for premium quality textiles and kids fashion</p>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2015, TextileHub started with a simple mission: to provide families with 
                high-quality, affordable textiles and kids clothing. What began as a small textile shop 
                has grown into a trusted online destination for thousands of happy customers.
              </p>
              <p>
                We believe that quality shouldn't come at a premium price. Every product we offer is 
                carefully selected to ensure it meets our strict standards for comfort, durability, and 
                style. From premium cotton towels to adorable kids fashion, we've got everything your 
                family needs.
              </p>
              <p>
                Today, we serve customers across India, delivering premium textiles right to their 
                doorstep. Our commitment to quality and customer satisfaction remains unchanged.
              </p>
            </div>
            <div className="story-image">
              <img src={towel11} alt="Our Store" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <FaAward />
              </div>
              <h3>Premium Quality</h3>
              <p>
                We source only the finest materials and work with trusted manufacturers to ensure 
                every product meets our high standards.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <FaUsers />
              </div>
              <h3>Customer First</h3>
              <p>
                Your satisfaction is our priority. We offer hassle-free returns, responsive customer 
                support, and a shopping experience you'll love.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <FaShieldAlt />
              </div>
              <h3>100% Genuine</h3>
              <p>
                Every product is guaranteed authentic. We stand behind our products with complete 
                transparency and integrity.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <FaLeaf />
              </div>
              <h3>Eco-Friendly</h3>
              <p>
                We're committed to sustainability. Many of our products are made from eco-friendly 
                materials and sustainable practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>50,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-card">
              <h3>500+</h3>
              <p>Premium Products</p>
            </div>
            <div className="stat-card">
              <h3>4.8/5</h3>
              <p>Average Rating</p>
            </div>
            <div className="stat-card">
              <h3>100%</h3>
              <p>Quality Guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="container">
          <h2>Our Mission</h2>
          <p>
            To become India's most trusted textile and kids fashion brand by delivering exceptional 
            quality, unbeatable value, and outstanding customer service. We envision a future where 
            every family has access to premium textiles that enhance their daily lives.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
