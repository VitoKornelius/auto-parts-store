import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getCartProducts, removeFromCart } from './Firebase'; // Імпорт функцій для отримання та видалення товарів з кошика
import { getAuth } from 'firebase/auth'; // Імпорт Firebase Authentication
import '../styles/Cart.css'; // Імпорт стилів для компонента
function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const auth = getAuth();

  const fetchCartItems = useCallback(async () => {
    try {
      const userId = auth.currentUser.uid;
      const cartProducts = await getCartProducts(userId);
      setCartItems(cartProducts);
    } catch (error) {
      console.error('Error fetching cart items:', error);
    }
  }, [auth.currentUser]);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  const handleRemoveItem = async (productId) => {
    try {
      const userId = auth.currentUser.uid;
      await removeFromCart(userId, productId);
      await fetchCartItems(); // Оновлення стану кошика після видалення
    } catch (error) {
      console.error('Error removing product from cart:', error);
    }
  };

  const totalPrice = cartItems.length > 0
    ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : 0;

  return (
    <div className="cart">
      <h2>Кошик</h2>
      <ul>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - {item.price} UAH (кількість: {item.quantity})
              <button className="remove-button" onClick={() => handleRemoveItem(item.id)}>Видалити</button>
            </li>
          ))
        ) : (
          <p>Кошик порожній</p>
        )}
      </ul>
      <p>Загальна сума: {totalPrice} UAH</p>
      <Link to="/checkout">Оформити замовлення</Link>
    </div>
  );
}

export default Cart;
