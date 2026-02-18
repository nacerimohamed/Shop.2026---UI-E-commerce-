import React from 'react';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">{item.price.toFixed(2)} €</p>
        
        <div className="cart-item-actions">
          <div className="quantity-control">
            <button 
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="quantity-btn"
            >
              <FiMinus />
            </button>
            <span className="quantity">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="quantity-btn"
              disabled={item.quantity >= item.stock}
            >
              <FiPlus />
            </button>
          </div>
          
          <button 
            onClick={() => removeFromCart(item.id)}
            className="remove-btn"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;