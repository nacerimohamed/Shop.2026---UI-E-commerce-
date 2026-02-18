import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Bienvenue sur <span className="highlight">Shop.2026</span>
        </h1>
        
        <p className="hero-subtitle">
          Découvrez les dernières tendances et produits exclusifs
        </p>
        
        <div>
          <Link to="/products" className="hero-btn">
            Découvrir nos produits
          </Link>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="stat-item">
          <span className="stat-number">1000+</span>
          <span className="stat-label">Produits</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">50k+</span>
          <span className="stat-label">Clients</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Support</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;