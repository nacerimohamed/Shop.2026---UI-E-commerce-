import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">Shop.2026</h3>
          <p className="footer-description">
            Votre destination shopping préférée pour les dernières tendances et produits de qualité.
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Liens rapides</h4>
          <ul className="footer-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Produits</Link></li>
            <li><Link to="/about">À propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Catégories</h4>
          <ul className="footer-links">
            <li><Link to="/products?category=electronics">Électronique</Link></li>
            <li><Link to="/products?category=clothing">Vêtements</Link></li>
            <li><Link to="/products?category=accessories">Accessoires</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-subtitle">Contact</h4>
          <ul className="footer-contact">
            <li>Email: contact@shop2026.com</li>
            <li>Tél: +33 1 23 45 67 89</li>
            <li>123 Rue du Commerce, Paris</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Shop.2026 - Tous droits réservés</p>
      </div>
    </footer>
  );
};

export default Footer;