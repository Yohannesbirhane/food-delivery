import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Classic Burger', price: 8.99, quantity: 2, image: '🍔' },
    { id: 2, name: 'Margherita Pizza', price: 14.50, quantity: 1, image: '🍕' }
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQuantity) };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    alert('Order placed successfully! Redirecting to dashboard to track delivery...');
    navigate('/dashboard');
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 3.99 : 0;
  const taxes = subtotal * 0.08;
  const total = subtotal + deliveryFee + taxes;

  return (
    <div className="cart-container">
      <div className="cart-content">
        <h2 className="cart-header">Your Cart</h2>

        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any food yet.</p>
            <NavLink to="/menu" className="checkout-btn" style={{ maxWidth: '300px', margin: '2rem auto' }}>
              Browse Menu
            </NavLink>
          </div>
        ) : (
          <>
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-details" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontSize: '2rem' }}>{item.image}</span>
                  <div>
                    <h4>{item.name}</h4>
                    <p>${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="item-actions">
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))}

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Taxes</span>
                <span>${taxes.toFixed(2)}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Place Order (${total.toFixed(2)})
            </button>
          </>
        )}
      </div>
    </div>
  );
}