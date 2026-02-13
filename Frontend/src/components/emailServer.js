// src/components/emailServer.js

// Підключення необхідних модулів
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();  // Завантаження змінних середовища з .env файлу

// Створення екземпляру Express
const app = express();
const port = process.env.PORT || 3001;  // Використання порту з .env або 3000 за замовчуванням

// Налаштування middleware
app.use(cors());
app.use(bodyParser.json());

// Налаштування транспорту для Nodemailer
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,       // Використання змінних середовища для безпеки
        pass: process.env.EMAIL_PASS   // Використовуйте app password для Gmail
    }
});

// Маршрут для відправлення електронної пошти
app.post('/send-email', async (req, res) => {
    const {name, email, cartItems, address, paymentMethod } = req.body;

    try {
        const cartList = cartItems.map(item => `
            <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.name}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${item.quantity}</td>
            </tr>
        `).join('');

        const mailOptions = {
            from: process.env.EMAIL,
            to: email,
            subject: 'Ваше замовлення підтверджено',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd;">
                    <h1 style="color: #333;">Дякуємо за ваше замовлення!</h1>
                    <p style="color: #555;">Шановний клієнт, ${name} </p>
                    <p style="color: #555;">Ваше замовлення успішно підтверджено. Ось товари, які ви замовили:</p>
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr>
                                <th style="border: 1px solid #ddd; padding: 8px; background-color: #f8f8f8;">Товар</th>
                                <th style="border: 1px solid #ddd; padding: 8px; background-color: #f8f8f8;">Кількість</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${cartList}
                        </tbody>
                    </table>
                    <p style="color: #555; padding-top: 10px;">Адреса доставки: ${address}</p>
                    <p style="color: #555;">Спосіб оплати: ${paymentMethod}</p>
                    <div style="text-align: center; padding-top: 20px;">
                        <a href="https://example.com/orders" style="display: inline-block; padding: 10px 20px; color: white; background-color: #007bff; text-decoration: none; border-radius: 5px;">Переглянути замовлення</a>
                    </div>
                    <p style="color: #555; padding-top: 20px;">Якщо у вас виникли питання, зв'яжіться з нами за адресою <a href="mailto:autopartstore890@gmail.com">autopartstore890@gmail.com</a>.</p>
                    <div style="text-align: center; padding: 20px 0;">
                        <small style="color: #aaa;">&copy; 2024 Ваша компанія. Всі права захищені.</small>
                    </div>
                </div>
            `
        };

        // Відправка електронного листа
        const info = await transporter.sendMail(mailOptions);
        console.log('Електронний лист відправлено: ' + info.response);
        res.status(200).send('Електронний лист відправлено: ' + info.response);
    } catch (error) {
        console.error('Помилка при відправленні електронного листа:', error.toString());
        res.status(500).send(error.toString());
    }
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущено на http://localhost:${port}`);
});
