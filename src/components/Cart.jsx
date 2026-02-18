import React from 'react';
import { useCart } from '../context/CartContext';
import { FiX, FiShoppingBag } from 'react-icons/fi';
import CartItem from './CartItem';
import './Cart.css';

const Cart = () => {
  const { cartItems, isCartOpen, setIsCartOpen, getCartTotal, clearCart } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>
            <FiShoppingBag /> Mon Panier
          </h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            <FiX />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Votre panier est vide</p>
              <button 
                className="continue-shopping-btn"
                onClick={() => setIsCartOpen(false)}
              >
                Continuer vos achats
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span className="total-price">{getCartTotal().toFixed(2)} €</span>
            </div>
            
            <div className="cart-actions">
              <button className="clear-btn" onClick={clearCart}>
                Vider le panier
              </button>
              <button className="checkout-btn">
                Procéder au paiement
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;