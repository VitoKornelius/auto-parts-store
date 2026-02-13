import { initializeApp } from 'firebase/app';
import { doc, getDoc, where, updateDoc, setDoc, getFirestore, collection, getDocs, addDoc, deleteDoc, query } from 'firebase/firestore/lite';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';


const firebaseConfig = {
    apiKey: "AIzaSyBDhYhVNmlQNsLdEoLMUcDy2J80INKdPrw",
    authDomain: "auto-parts-store-9ed9f.firebaseapp.com",
    projectId: "auto-parts-store-9ed9f",
    storageBucket: "auto-parts-store-9ed9f.appspot.com",
    messagingSenderId: "707385214209",
    appId: "1:707385214209:web:7a67ead3163abc9382c700"
};

// Ініціалізація Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();

// Отримати всі продукти
export async function getProduct() {
    try {
        const productCol = collection(db, 'tovar');
        const q = query(productCol);
        const productSnapshot = await getDocs(q);
        const productList = productSnapshot.docs.map((doc) => ({
            id: doc.id,  // додайте ID документа
            ...doc.data() // повертає об'єкт з даними документа
        }));
        return productList;
    } catch (error) {
        console.error("Error getting data: ", error);
        return [];
    }
}

// Додати новий продукт
export async function setProduct(productData) {
    try {
        const productCol = collection(db, 'tovar');
        await addDoc(productCol, productData);
        console.log("Data added successfully!");
    } catch (error) {
        console.error("Error adding data to collection: ", error);
    }
}

// Видалити продукт за ID
export async function deleteProduct(productId) {
    try {
        const productDoc = doc(db, 'tovar', productId);
        await deleteDoc(productDoc);
        console.log("Product deleted successfully!");
    } catch (error) {
        console.error("Error deleting product: ", error);
    }
}
export async function SetCart(userId, product) {
    try {
        const cartDocRef = doc(db, 'cart', `${userId}_${product.id}`);
        const cartDocSnapshot = await getDoc(cartDocRef);

        if (cartDocSnapshot.exists()) {
            // Якщо документ існує, оновлюємо кількість товару
            await updateDoc(cartDocRef, {
                quantity: cartDocSnapshot.data().quantity + 1
            });
        } else {
            // Якщо документ не існує, створюємо новий з вказаною кількістю
            await setDoc(cartDocRef, { ...product, quantity: 1, userId });
        }

        console.log("Product added to cart successfully!");
    } catch (error) {
        console.error("Error adding product to cart: ", error);
    }
}
// Видалити продукт з кошика за ID користувача та ID товару
export async function removeFromCart(userId, productId) {
    try {
        const cartDocRef = doc(db, 'cart', `${userId}_${productId}`);
        await deleteDoc(cartDocRef);
        console.log("Product removed from cart successfully!");
    } catch (error) {
        console.error("Error removing product from cart: ", error);
    }
}
// Отримати всі продукти з кошика
export async function getCartProducts(userId) {
    try {
        const cartCol = collection(db, 'cart');
        const q = query(cartCol, where("userId", "==", userId));
        const cartSnapshot = await getDocs(q);
        const cartProducts = cartSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        return cartProducts;
    } catch (error) {
        console.error("Error getting cart products: ", error);
        return [];
    }
}
export async function sendOrderEmail(name, email, cartItems, address, paymentMethod) {
    try {
        const response = await fetch('http://localhost:3001/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({name, email, cartItems, address, paymentMethod })
        });

        if (!response.ok) {
            throw new Error('Failed to send email');
        }

        console.log('Order email sent successfully!');
    } catch (error) {
        console.error('Error sending order email:', error);
    }
}
export async function clearCart() {
    try {
        const cartCol = collection(db, 'cart');
        const cartSnapshot = await getDocs(cartCol);
        const batch = db.batch(); // Створюємо батч для масової операції

        cartSnapshot.docs.forEach(doc => {
            batch.delete(doc.ref); // Додаємо операцію видалення для кожного документа
        });

        await batch.commit(); // Виконуємо всі операції в батчі
        console.log('Cart cleared successfully!');
    } catch (error) {
        console.error('Error clearing cart:', error);
    }
}