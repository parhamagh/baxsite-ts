import React from 'react';

export default function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2>ارتباط با ما</h2>
                {/* فعلا فرم کار نمی‌کند تا به بک‌ند وصل کنیم */}
                <form className="contact-form" onSubmit={(e: React.FormEvent) => e.preventDefault()}>
                    <input type="text" name="name" placeholder="نام و نام خانوادگی" required />
                    <input type="email" name="email" placeholder="ایمیل" required />
                    <textarea name="message" placeholder="پیام شما" required></textarea>
                    <button type="submit">ارسال پیام</button>
                </form>
            </div>
        </section>
    );
}
