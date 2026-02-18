import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiSearch, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { getCartCount, setIsCartOpen } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
          
          <Link to="/" className="logo">
            <span className="logo-text">Shop<span className="logo-highlight">.2026</span></span>
          </Link>

          <div className="nav-links desktop">
            <Link to="/" className="nav-link">Accueil</Link>
            <Link to="/products" className="nav-link">Tous les produits</Link>
            <button 
              onClick={() => handleCategoryClick('electronics')} 
              className="nav-link category-link"
            >
              Électronique
            </button>
            <button 
              onClick={() => handleCategoryClick('clothing')} 
              className="nav-link category-link"
            >
              Vêtements
            </button>
            <button 
              onClick={() => handleCategoryClick('accessories')} 
              className="nav-link category-link"
            >
              Accessoires
            </button>
          </div>
        </div>

        <div className="navbar-right">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              <FiSearch />
            </button>
          </form>

          <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
            <FiShoppingCart />
            {getCartCount() > 0 && (
              <span className="cart-badge">{getCartCount()}</span>
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Accueil</Link>
          <Link to="/products" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Tous les produits</Link>
          <button 
            onClick={() => handleCategoryClick('electronics')} 
            className="mobile-link category-link"
          >
            Électronique
          </button>
          <button 
            onClick={() => handleCategoryClick('clothing')} 
            className="mobile-link category-link"
          >
            Vêtements
          </button>
          <button 
            onClick={() => handleCategoryClick('accessories')} 
            className="mobile-link category-link"
          >
            Accessoires
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;