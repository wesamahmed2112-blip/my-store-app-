import React from 'react';

function Navbar({ cartCount, totalPrice, userName }) {
  return (
    <header className="pink-navbar">
      <div className="nav-brand">
        <h2>✨ My  Store 🛍️</h2>
      </div>

      <div className="nav-user">
        <span>Welcome, <strong>{userName}</strong> 💕</span>
      </div>

      <div className="nav-cart-badge">
        <span>🛒 {cartCount} Items</span>
        <span className="cart-total">${totalPrice}</span>
      </div>
    </header>
  );
}

export default Navbar;