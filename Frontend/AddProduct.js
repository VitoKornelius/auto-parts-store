// src/components/AddProduct.js
import React, { useState } from 'react';

function AddProduct({ onAdd }) {
  const [product, setProduct] = useState({ name: '', price: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (product.name && product.price) {
      onAdd({ ...product, price: Number(product.price) });
      setProduct({ name: '', price: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-product">
      <input
        type="text"
        placeholder="Назва товару"
        value={product.name}
        onChange={(e) => setProduct({ ...product, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Ціна"
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: e.target.value })}
      />
      <button type="submit">Додати</button>
    </form>
  );
}

export default AddProduct;
