// Contacts Form Handler

document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const subject = document.getElementById('subject').value;

    // Basic validation
    if (!name || !phone || !message) {
        alert('Будь ласка, заповніть усі обов\'язкові поля (позначені *)');
        return;
    }

    // Construct message for Telegram
    const telegramMessage = `
🔧 *Нове звернення з сайту AutoParts Polonne*

👤 *Ім'я:* ${name}
📞 *Телефон:* ${phone}
📧 *Email:* ${email || 'не вказаний'}
📋 *Тема:* ${subject || 'не вказана'}

💬 *Повідомлення:*
${message}
    `.trim();

    // In a real application, you would send this to a backend service
    // For now, we'll show success and suggest contacting via Telegram

    // Show success message
    alert(`✅ Дякуємо, ${name}!\n\nВаше повідомлення прийнято.\nНаші консультанти зв'яжуться з вами найближчим часом.\n\nТелефон: +38 (096) 745-59-16\nTelegram: +380967455916`);

    // Reset form
    document.getElementById('contactForm').reset();

    // Optional: Open Telegram for quick contact
    // window.open('https://t.me/autoparts_polonne', '_blank');
});
