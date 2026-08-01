import React from 'react';

function Card({ product, count, onAdd, onRemove }) {
  return (
    <div className="pink-card">
      <div className="card-image-wrapper">
        <img src={product.image} alt={product.name} className="product-img" />
      </div>

      <div className="card-info">
        <h3>{product.name}</h3>
        <p className="price">${product.price}</p>

        <div className="cart-controls">
          <button onClick={onRemove} className="btn-qty remove" disabled={count === 0}>
            -
          </button>
          <span className="count-badge">{count}</span>
          <button onClick={onAdd} className="btn-qty add">
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;