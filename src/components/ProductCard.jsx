import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container">
          <img src={product.image} alt={product.name} className="product-image" />
          {product.stock < 5 && (
            <span className="stock-badge">Plus que {product.stock}</span>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-brand">{product.brand}</p>
          
          <div className="product-rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                ★
              </span>
            ))}
            <span className="rating-number">({product.rating})</span>
          </div>
          
          <p className="product-price">{product.price.toFixed(2)} €</p>
        </div>
      </Link>
      
      <div className="product-actions">
        <button 
          className="add-to-cart-btn"
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          <FiShoppingCart /> 
          {product.stock === 0 ? 'Rupture' : 'Ajouter'}
        </button>
        
        <button className="wishlist-btn">
          <FiHeart />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;