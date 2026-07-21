import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Мокові дані для пропозицій
const INITIAL_OFFERS = [
    {
        id: 1,
        type: 'discount',
        title: 'Знижка на товар, яким ви цікавилися',
        text: 'Купуйте Приставний столик Fabrika Kris (FK-W4099) за 449 ₴ замість 668 ₴. Пропозиція дійсна 8 червня 2026 року.',
        date: 'Від 8 червня 2026, 11:41',
        link: '/catalog'
    },
    {
        id: 2,
        type: 'email',
        title: 'Заповніть поле Email',
        text: 'Підвищте безпеку вашого акаунту. Додайте ваш email як ще один спосіб зв\'язку з вами.',
        date: 'Від 8 червня 2026, 10:23',
        link: '/profile'
    }
];

// Іконки для пропозицій
const EmailIcon = () => (
    <div className="w-16 h-16 rounded-[14px] bg-[#38bdf8] flex items-center justify-center shrink-0">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    </div>
);

const DiscountIcon = () => (
    <div className="w-16 h-16 rounded-[14px] bg-[#fef3c7] flex items-center justify-center shrink-0">
        <svg className="w-8 h-8 text-[#f59e0b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
    </div>
);

// Дані навігації для бокового меню (тонкі іконки, уніфіковані з іншими сторінками)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: true }, // Активний пункт
    { name: "Кошик", path: "/cart", icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

export default function OffersPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору
    const [offers] = useState(INITIAL_OFFERS);

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-10 font-sans">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">

                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    {/* Картка користувача */}
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#2bb35a] rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0">
                            {/* Безпечна перевірка, щоб уникнути помилки */}
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">
                                Привіт, {customer?.firstName || "ім'я"}
                            </p>
                            <p className="text-[13px] text-gray-500 truncate">
                                {customer?.email || "test124@gmail.com"}
                            </p>
                        </div>
                    </div>

                    {/* Навігація */}
                    <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm py-2 overflow-hidden">
                        <ul className="flex flex-col">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        to={item.path || "#"}
                                        className={`flex items-center justify-between px-5 py-[13px] transition-colors ${
                                            item.isActive
                                                ? "bg-[#eafbef] text-[#2bb35a]"
                                                : "text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            {/* Зменшені іконки */}
                                            <svg className={`w-4 h-4 ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                                                {item.icon}
                                            </svg>
                                            <span className={`text-[14px] ${item.isActive ? 'font-semibold' : 'font-medium'}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        {/* Дуже маленькі стрілочки */}
                                        <svg className={`w-[10px] h-[10px] ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

                {/* ====== ГОЛОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0 w-full flex flex-col">
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6 mt-1">Пропозиції, що заслуговують на увагу</h1>

                    {offers.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
                            <p className="text-gray-600 text-[15px]">Наразі для вас немає нових пропозицій.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {offers.map((offer) => (
                                <div
                                    key={offer.id}
                                    className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 hover:shadow-md transition-all duration-200"
                                >
                                    {/* Іконка */}
                                    {offer.type === 'email' ? <EmailIcon /> : <DiscountIcon />}

                                    {/* Текст */}
                                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                                        <p className="text-[16px] font-bold text-gray-900">{offer.title}</p>
                                        <p className="text-[14px] text-gray-500 mt-1.5 leading-relaxed">{offer.text}</p>
                                        <p className="text-[12px] text-gray-400 mt-3">{offer.date}</p>
                                    </div>

                                    {/* Кнопка */}
                                    <Link
                                        to={offer.link}
                                        className="bg-[#2bb35a] text-white text-[14px] font-medium px-8 py-2.5 rounded-[10px] hover:bg-[#23994c] transition shrink-0 self-start sm:self-center w-full sm:w-auto text-center mt-2 sm:mt-0 shadow-sm"
                                    >
                                        Перейти
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </main>

            </div>
        </div>
    );
}