import React from 'react';
import '../styles/ProductItem.css'; // Імпорт стилів для товару

function ProductItem({ product, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(product); // Викликати колбек для додавання товару у кошик
  };

  return (
    <div className="product-item">
      <div className="product-image">
        <img src={product.imageUrl} alt={product.name} />
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <p>Ціна: {product.price} UAH</p>
      </div>
      <button className="add-to-cart-button" onClick={handleAddToCart}>
        Додати у кошик
      </button>
    </div>
  );
}

export default ProductItem;
