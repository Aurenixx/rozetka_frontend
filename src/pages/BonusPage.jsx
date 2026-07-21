import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (тонкі іконки, як на попередніх сторінках)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: true }, // Активний пункт
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Кошик", path: "/cart", icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

const FAQ_ITEMS = [
    {
        title: "Як використовувати бонусні гривні?",
        content: (
            <div className="space-y-4">
                <div className="space-y-3 text-[14px] text-gray-600">
                    <p>1. Додайте товар продавця Froggy place до кошика і перейдіть до оформлення замовлення.</p>
                    <p>2. Введіть суму Froggy coins, яку ви хочете використати, у відповідне поле.</p>
                    <p>3. Доступні бонуси застосовуються у межах знижки, і сума до оплати буде перерахована.</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-5 text-[13px] text-gray-500 leading-relaxed shadow-sm mt-4">
                    Накопичуйте Froggy coins за купівлю товарів Froggy place та використовуйте їх для отримання знижки до 99% на покупку товару в наступних замовленнях. Після активації coins Froggy coins замовлення буде складне не менше 3 грн.
                </div>
            </div>
        )
    },
    {
        title: "Що таке Froggy coins?",
        content: (
            <div className="text-[14px] text-gray-600">
                <p>Froggy coins — це внутрішня бонусна валюта маркетплейсу Froggy Place, яку ви можете використовувати для отримання знижок на майбутні покупки.</p>
            </div>
        )
    }
];

export default function BonusAccount() {
    const { customer } = useAuthStore(); // ДОДАНО: отримуємо дані користувача зі стору

    // Встановлюємо 0 як активний індекс за замовчуванням (щоб перше питання було розгорнуте, як на фото)
    const [openFaqIndex, setOpenFaqIndex] = useState(0);

    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
                
                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#2bb35a] rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0">
                            {/* Безпечна перевірка, щоб код не ламався */}
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">
                                Привіт, {customer?.firstName || 'Admin'}
                            </p>
                            <p className="text-[13px] text-gray-500 truncate">
                                {customer?.email || 'admin@example.com'}
                            </p>
                        </div>
                    </div>

                    <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm py-2 overflow-hidden">
                        <ul className="flex flex-col">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        to={item.path || "#"}
                                        className={`flex items-center justify-between px-5 py-[13px] transition-colors ${
                                            item.isActive ? "bg-[#eafbef] text-[#2bb35a]" : "text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <svg className={`w-4 h-4 ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                                                {item.icon}
                                            </svg>
                                            <span className={`text-[14px] ${item.isActive ? 'font-semibold' : 'font-medium'}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        <svg className={`w-[10px] h-[10px] ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

                {/* ====== ОСНОВНА ЧАСТИНА ====== */}
                <main className="flex-1 min-w-0 w-full flex flex-col">
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6">Бонусний рахунок</h1>

                    {/* Топ 3 картки */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        {/* Картка 1: Froggy coins */}
                        <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 flex flex-col">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 bg-[#fcd34d] rounded-full flex items-center justify-center text-white text-[12px] shrink-0 border-2 border-white shadow-sm">
                                    <span className="opacity-90">|||</span>
                                </div>
                                <span className="text-[14px] font-semibold text-gray-700">Froggy coins</span>
                            </div>
                            <p className="text-[42px] font-black text-gray-900 leading-tight mt-1">0</p>
                            <p className="text-[12px] font-medium text-[#2bb35a] mt-1">Доступні для списання</p>
                        </div>

                        {/* Картка 2: Бонуси */}
                        <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 flex flex-col">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xl">🎁</span>
                                <span className="text-[14px] font-semibold text-gray-700">Бонуси</span>
                            </div>
                            <p className="text-[42px] font-black text-gray-900 leading-tight mt-1">0</p>
                            <p className="text-[12px] font-medium text-[#2bb35a] mt-1">Доступні для списання</p>
                        </div>

                        {/* Картка 3: Інформація */}
                        <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 flex items-start gap-4">
                            <div className="w-12 h-12 bg-[#fffbeb] rounded-full flex items-center justify-center text-2xl shrink-0">
                                🐸
                            </div>
                            <p className="text-[13px] text-gray-600 leading-relaxed mt-1">
                                Бонуси можна використати лише для оплати товарів продавця Froggy place
                            </p>
                        </div>
                    </div>

                    {/* Інструкція (2 колонки) */}
                    <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                            {/* Крок 1 */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-[#f0fdf4] rounded-full flex items-center justify-center shrink-0">
                                    <div className="w-6 h-6 bg-[#fcd34d] rounded-full flex items-center justify-center text-white text-[12px] border-2 border-white shadow-sm">
                                        <span className="opacity-90">|||</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[14px] text-gray-700 leading-relaxed">
                                        <span className="font-semibold text-gray-900">1.</span> Накопичуйте Froggy coins та використовуйте їх для отримання знижки до 99% на покупку товару.
                                    </p>
                                    <Link to="/about-coins" className="inline-flex items-center gap-1 text-[13px] text-[#2bb35a] font-medium mt-2 hover:text-[#23994c] transition">
                                        Дивитись ще 
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                </div>
                            </div>

                            {/* Крок 2 */}
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-[#f0f9ff] rounded-full flex items-center justify-center shrink-0">
                                    <svg className="w-6 h-6 text-[#0ea5e9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[14px] text-gray-700 leading-relaxed">
                                        <span className="font-semibold text-gray-900">2.</span> Купуйте товари з позначкою Froggy coins та автоматично отримуйте бонуси на рахунок.
                                    </p>
                                    <Link to="/catalog?filter=coins" className="inline-flex items-center gap-1 text-[13px] text-[#2bb35a] font-medium mt-2 hover:text-[#23994c] transition">
                                        Товари за Froggy coin 
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Аккордеон (окремі картки) */}
                    <div className="space-y-4">
                        {FAQ_ITEMS.map((item, index) => {
                            const isOpen = openFaqIndex === index;
                            
                            return (
                                <div key={index} className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none hover:bg-gray-50 transition-colors"
                                    >
                                        <span className="text-[16px] font-bold text-gray-900">{item.title}</span>
                                        <svg
                                            className={`w-5 h-5 text-gray-400 shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    <div
                                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
                                    >
                                        <div className="border-t border-gray-100 pt-5">
                                            {item.content}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </main>
            </div>
        </div>
    );
}