import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import Loading from '../components/Loading';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    // Simuler un chargement
    setTimeout(() => {
      const found = products.find(p => p.id === parseInt(id));
      setProduct(found);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Produit non trouvé</h2>
        <Link to="/products" className="back-btn">
          Retour aux produits
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-details-page">
      <div className="product-details-container">
        <div className="product-gallery">
          <img src={product.image} alt={product.name} className="product-main-image" />
        </div>

        <div className="product-info">
          <h1 className="product-name">{product.name}</h1>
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
          
          <div className="product-stock">
            {product.stock > 0 ? (
              <span className="in-stock">✓ En stock ({product.stock} disponibles)</span>
            ) : (
              <span className="out-of-stock">✗ Rupture de stock</span>
            )}
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-actions">
            <div className="quantity-selector">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="quantity-btn"
                disabled={product.stock === 0}
              >
                <FiMinus />
              </button>
              <span className="quantity">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                className="quantity-btn"
                disabled={quantity >= product.stock}
              >
                <FiPlus />
              </button>
            </div>

            <button 
              className="add-to-cart-large"
              onClick={() => addToCart(product, quantity)}
              disabled={product.stock === 0}
            >
              <FiShoppingCart />
              {product.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
            </button>

            <button className="wishlist-large">
              <FiHeart />
            </button>
          </div>

          <div className="product-meta">
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Marque:</strong> {product.brand}</p>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2 className="related-title">Produits similaires</h2>
          <div className="related-grid">
            {relatedProducts.map(p => (
              <Link to={`/product/${p.id}`} key={p.id} className="related-card">
                <img src={p.image} alt={p.name} className="related-image" />
                <h3 className="related-name">{p.name}</h3>
                <p className="related-price">{p.price.toFixed(2)} €</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;