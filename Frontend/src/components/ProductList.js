import React, { useState, useEffect } from 'react';
import ProductItem from './ProductItem';
import SearchBar from './SearchBar';
import { getProduct, SetCart } from './Firebase'; // Імпортуйте функції Firebase
import { getAuth } from 'firebase/auth';
import '../styles/ProductList.css'; // Імпорт стилів для компонента

function ProductList() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cart, setCart] = useState([]);
  const auth = getAuth();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProduct(); // Отримання даних про продукти з Firebase
        setProducts(data); // Встановлення стану з продуктами
        const uniqueCategories = [...new Set(data.map(product => product.category))]; // Унікальні категорії
        setCategories(uniqueCategories); // Встановлення стану з категоріями
      } catch (error) {
        console.error('Error fetching products:', error); // Обробка помилки
      }
    };
  
    fetchProducts(); // Виклик функції для завантаження продуктів
  }, []); // Виконується один раз при монтуванні компонента

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedCategory === '' || product.category.toLowerCase() === selectedCategory.toLowerCase())
  );

  const handleCategoryClick = (category) => {
    setSelectedCategory(category); // Встановлення вибраної категорії для фільтрації
    setSearchQuery(''); // Очистка рядка пошуку при виборі категорії
  };

  const addToCart = async (product) => {
    try {
        const userId = auth.currentUser.uid; // Отримання ідентифікатора користувача
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            const updatedCart = cart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            setCart(updatedCart);
            await SetCart(userId, { ...existingItem, quantity: 1 }); // Збільшуємо на 1
        } else {
            const newCartItem = { ...product, quantity: 1 };
            setCart([...cart, newCartItem]);
            await SetCart(userId, newCartItem);
        }
    } catch (error) {
        console.error('Error adding product to cart:', error);
    }
};

  return (
    <div className="product-list-container">
      <div className="categories-container">
        <h2>Категорії товарів</h2>
        <ul className="categories-list">
          <li key="all" className={selectedCategory === '' ? 'active' : ''}>
            <button onClick={() => handleCategoryClick('')}>Усі</button>
          </li>
          {categories.map(category => (
            <li key={category} className={selectedCategory === category ? 'active' : ''}>
              <button onClick={() => handleCategoryClick(category)}>{category}</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="products-list">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <div className="product-items">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductItem key={product.id} product={product} onAddToCart={addToCart} />
            ))
          ) : (
            <p>Товари не знайдено</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
