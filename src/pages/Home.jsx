import React from 'react';
import Hero from '../components/Hero';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      <Hero />
      
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Produits populaires</h2>
            <Link to="/products" className="view-all-link">
              Voir tout →
            </Link>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Catégories populaires</h2>
          
          <div className="categories-grid">
            <Link to="/products?category=electronics" className="category-card">
              <div className="category-icon">📱</div>
              <h3>Électronique</h3>
            </Link>
            
            <Link to="/products?category=clothing" className="category-card">
              <div className="category-icon">👕</div>
              <h3>Vêtements</h3>
            </Link>
            
            <Link to="/products?category=accessories" className="category-card">
              <div className="category-icon">🕶️</div>
              <h3>Accessoires</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Livraison gratuite</h3>
              <p>Pour toute commande de plus de 50€</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Paiement sécurisé</h3>
              <p>Transactions 100% sécurisées</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Retours gratuits</h3>
              <p>Sous 30 jours</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Support 24/7</h3>
              <p>Service client disponible</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;