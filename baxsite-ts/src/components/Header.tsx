import { useState } from 'react';

export default function Header() {
    // این خط جایگزین تمام کدهای JS قبلی برای باز و بسته کردن منو است!
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // تابعی برای بستن منو وقتی روی لینک کلیک میشه
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="site-header">
            <div className="container header-inner">
                <div className="logo">
                    <a href="#home">Baxsite</a>
                </div>

                {/* دکمه همبرگری */}
                <div
                    className="menu-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)} // وقتی کلیک شد، وضعیت رو برعکس کن
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            {/* اگر isMenuOpen ترو باشه، کلاس open اضافه میشه */}
            <nav className={`site-nav ${isMenuOpen ? 'open' : ''}`}>
                <ul>
                    <li><a href="#home" onClick={closeMenu}>خانه</a></li>

                    <li className="has-submenu">
                        <a href="#services">طراحی سایت</a>
                        <ul className="submenu">
                            <li><a href="#services" onClick={closeMenu}>طراحی سایت فروشگاهی</a></li>
                            <li><a href="#services" onClick={closeMenu}>طراحی سایت شرکتی</a></li>
                            <li><a href="#services" onClick={closeMenu}>طراحی سایت اختصاصی</a></li>
                        </ul>
                    </li>

                    <li className="has-submenu">
                        <a href="#seo">خدمات سئو</a>
                        <ul className="submenu">
                            <li><a href="#seo" onClick={closeMenu}>سئو سایت</a></li>
                            <li><a href="#seo" onClick={closeMenu}>استراتژی سئو</a></li>
                        </ul>
                    </li>

                    <li><a href="#works" onClick={closeMenu}>نمونه کارها</a></li>
                    <li><a href="#contact" onClick={closeMenu}>ارتباط با ما</a></li>
                </ul>
            </nav>
        </header>
    );
}