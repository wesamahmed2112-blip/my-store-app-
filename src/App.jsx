import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Card from './components/Card';
import './App.css';

// قائمة منتجات متنوعة وجديدة للمتجر
const initialProducts = [
  { id: 1, name: 'Pink Headphones 🎧', price: 45, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400' },
  { id: 2, name: 'Cute Water Bottle 🍓', price: 15, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400' },
  { id: 3, name: 'Aesthetic Journal 📖', price: 20, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' },
  { id: 4, name: 'Pastel Mug ☕', price: 12, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400' },
  { id: 5, name: 'Flower Desk Lamp 🌸', price: 30, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400' },
  { id: 6, name: 'Soft Teddy Bear 🧸', price: 25, image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=400' },
  { id: 7, name: 'Wireless Keyboard ⌨️', price: 50, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400' },
  { id: 8, name: 'Pink Mouse Pad 🖱️', price: 18, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400' },
  { id: 9, name: 'Desk Organizer 📂', price: 22, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp4u2hVnDmeg48O2Kbl_iXjiT8DXlDfLx35EKUA8rCaA&s=10' },
  { id: 10, name: 'Scented Candle 🕯️', price: 16, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400' },
  { id: 11, name: 'Mini Calculator 🧮', price: 14, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvTLOJrGGhbvH4rq9bZypitk4cSL1o21Tuzb_2d320aA&s=10' },
  { id: 12, name: 'Cute Pen Set 🖊️', price: 10, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSPFpAq-SF_0YPWyVZl6-4flCcSIu3EIESaMJywmU5OQ&s=10' },
];

function App() {
  const [userName, setUserName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [counts, setCounts] = useState(Array(initialProducts.length).fill(0));

  const handleLogin = (e) => {
    e.preventDefault();
    if (userName.trim() !== '') {
      setIsLoggedIn(true);
    }
  };

  const handleAdd = (index) => {
    const newCounts = [...counts];
    newCounts[index] += 1;
    setCounts(newCounts);
  };

  const handleRemove = (index) => {
    const newCounts = [...counts];
    if (newCounts[index] > 0) {
      newCounts[index] -= 1;
      setCounts(newCounts);
    }
  };

  const totalCartCount = counts.reduce((a, b) => a + b, 0);
  const totalPrice = counts.reduce((sum, count, index) => sum + count * initialProducts[index].price, 0);

  if (!isLoggedIn) {
    return (
      <div className="login-wrapper">
        <div className="login-card">
          <h2>✨ Welcome to My Store 🛍️ ✨</h2>
          <p>Please enter your name to continue 💕</p>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="text"
              placeholder="Enter your username..."
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="pink-input"
              required
            />
            <button type="submit" className="pink-btn">
              Enter Store 💖
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="main-container">
      <Navbar
        cartCount={totalCartCount}
        totalPrice={totalPrice}
        userName={userName}
      />

      <main className="products-container">
        {initialProducts.map((product, index) => (
          <Card
            key={product.id}
            product={product}
            count={counts[index]}
            onAdd={() => handleAdd(index)}
            onRemove={() => handleRemove(index)}
          />
        ))}
      </main>
    </div>
  );
}

export default App;