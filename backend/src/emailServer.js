const nodemailer = require('nodemailer');

function sendEmail({ name, email, cartItems, address, paymentMethod }) {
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
        <h1>Дякуємо за ваше замовлення!</h1>
        <p>Шановний(а) ${name}, ваше замовлення підтверджено.</p>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr>
              <th style="border: 1px solid #ddd; padding: 8px;">Товар</th>
              <th style="border: 1px solid #ddd; padding: 8px;">Кількість</th>
            </tr>
          </thead>
          <tbody>${cartList}</tbody>
        </table>
        <p>Адреса: ${address}</p>
        <p>Оплата: ${paymentMethod}</p>
      </div>
    `
  };

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS
    }
  });

  return transporter.sendMail(mailOptions);
}

module.exports = { sendEmail };
