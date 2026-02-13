// src/components/Checkout.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Імпорт useNavigate і Link для перенаправлення
import { getCartProducts, sendOrderEmail, clearCart } from './Firebase';
import { getAuth } from 'firebase/auth';
import '../styles/Checkout.css'; // Імпорт стилів для компонента

function Checkout() {
    const [cartItems, setCartItems] = useState([]);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showOrderForm, setShowOrderForm] = useState(false); // Стан для показу форми замовлення
    const [orderSuccess, setOrderSuccess] = useState(false); // Стан для показу повідомлення про успішне замовлення


    useEffect(() => {
        const fetchCartItems = async () => {
            setIsLoading(true);
            try {
                const auth = getAuth();
                const user = auth.currentUser;

                if (user) {
                    const items = await getCartProducts(user.uid);
                    setCartItems(items);
                } else {
                    console.error('User is not logged in');
                }
            } catch (error) {
                console.error('Error fetching cart items:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCartItems();
    }, []);

    const handleOrder = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        try {
            await sendOrderEmail(name, email, cartItems, address, paymentMethod);
            await clearCart(); // Очистити кошик після відправлення листа
            setOrderSuccess(true);
            setShowOrderForm(false); // Сховати форму після успішного замовлення
        } catch (error) {
            console.error('Error handling order:', error);
        }
        setIsLoading(false);
    };

    const handleStartOrder = () => {
        setShowOrderForm(true); // Показати форму замовлення
        setOrderSuccess(false); // Сховати повідомлення про успішне замовлення
    };

    return (
        <div className="checkout-container">
            <h2>Оформлення замовлення</h2>
            {orderSuccess ? (
                <div className="order-confirmation">
                    <p>Ваше замовлення успішно оформлено! Перевірте електронну пошту: {email}</p>
                    <Link to="/" className="back-to-home-button">На головну сторінку</Link>
                </div>
            ) : (
                <>
                    <div className="cart-summary">
                        <h3>Ваш кошик</h3>
                        <ul>
                            {cartItems.map(item => (
                                <li key={item.id}>{item.name} - {item.quantity} шт.</li>
                            ))}
                        </ul>
                    </div>
                    {!showOrderForm ? (
                        <button onClick={handleStartOrder} className="checkout-button">
                            Оформити замовлення
                        </button>
                    ) : (
                        <form onSubmit={handleOrder} className="order-form">
                            <div>
                                <label>Ім'я:</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Адреса:</label>
                                <input
                                    type="text"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Електронна пошта:</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Спосіб оплати:</label>
                                <select
                                    value={paymentMethod}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    required
                                >
                                    <option value="">Виберіть спосіб оплати</option>
                                    <option value="Visa">Visa</option>
                                    <option value="Mastercard">Mastercard</option>
                                    <option value="Apple Pay">Apple Pay</option>
                                    <option value="Google Pay">Google Pay</option>
                                    <option value="Visa Checkout">Visa Checkout</option>
                                    <option value="Masterpass">Masterpass</option>
                                    <option value="Frisbee">Frisbee</option>
                                    <option value="Prostir">Prostir</option>
                                </select>
                            </div>
                            <button type="submit" className="checkout-button" disabled={isLoading}>
                                {isLoading ? 'Обробка...' : 'Оплатити'}
                            </button>
                        </form>
                    )}
                </>
            )}
        </div>
    );
}

export default Checkout;
