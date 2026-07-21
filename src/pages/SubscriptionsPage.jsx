import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (повний список)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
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
    { name: "Розміри", path: "/sizes", icon: <><path d="M4 6h16M4 10h16M4 14h16M4 18h7" /></>, isActive: false },
    { name: "Посилки", path: "/parcels", icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>, isActive: false },
    { name: "Гаманець", path: "/wallet", icon: <><path d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5m-4 0h4" /><path d="M17 12a2 2 0 11-4 0 2 2 0 014 0z" /></>, isActive: false },
    { name: "Підписки", path: "/subscriptions", icon: <><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></>, isActive: true }, // Активний пункт
];

// Дані для рендеру чекбоксів
const mailingOptions = [
    { key: 'surveys', title: 'Опитування', desc: 'Отримуйте запрошення для участі в опитуваннях, консультаціях і тестуванні інструментів.' },
    { key: 'news', title: 'Новини Froggyplace', desc: 'Новини компанії та пропозиції співпраці.' },
    { key: 'marketing', title: 'Маркетингові пропозиції', desc: 'Періодично ми проводимо маркетингові активності та акції зі знижками, розіграшами, промокодами та іншими інструментами, що можуть допомогти вам заощадити на покупці, підібрати подарунок собі чи рідним.' },
    { key: 'recommendations', title: 'Рекомендації засновані на клієнтському досвіді', desc: 'Наші алгоритми вивчають поведінку клієнтів. Ґрунтуючись на цій інформації, ми формуємо персональні, своєчасні та вигідні пропозиції для підписника.' }
];

const channelOptions = [
    { key: 'email', title: 'Email-листи' },
    { key: 'viber', title: 'Повідомлення у Viber' },
    { key: 'sms', title: 'SMS-повідомлення' },
    { key: 'app', title: 'Сповіщення у мобільному додатку' },
    { key: 'browser', title: 'Сповіщення у веб-браузері' }
];

export default function SubscriptionsPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору

    const [isSaving, setIsSaving] = useState(false);
    const [preferences, setPreferences] = useState({
        surveys: true,
        news: true,
        marketing: false,
        recommendations: false,
        email: false,
        viber: true,
        sms: false,
        app: true,
        browser: false,
    });

    const handleToggle = (key) => {
        setPreferences((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
        }, 1200);
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <style>{`
                @keyframes fadeSlideIn {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .page-enter {
                    animation: fadeSlideIn 0.38s ease both;
                }
            `}</style>

            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start page-enter">
                
                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#2bb35a] rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0">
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

                {/* ====== MAIN CONTENT ====== */}
                <main className="flex-1 min-w-0 w-full flex flex-col">
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6 mt-1">Підписки</h1>

                    <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 sm:p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">

                            {/* ===== Види розсилок ===== */}
                            <div>
                                <h2 className="text-[16px] font-bold text-gray-900 mb-5">Види розсилок</h2>
                                <div className="space-y-6">
                                    {mailingOptions.map((opt) => (
                                        <label key={opt.key} className="flex items-start gap-3.5 cursor-pointer group">
                                            <input 
                                                type="checkbox" 
                                                className="hidden" 
                                                checked={preferences[opt.key]} 
                                                onChange={() => handleToggle(opt.key)} 
                                            />
                                            {/* Кастомний чекбокс */}
                                            <div className={`w-[22px] h-[22px] mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                                preferences[opt.key] ? 'bg-[#2bb35a] border-[#2bb35a]' : 'border-gray-300 group-hover:border-[#2bb35a]'
                                            }`}>
                                                {preferences[opt.key] && (
                                                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-[14px] font-bold text-gray-900 leading-tight">{opt.title}</p>
                                                <p className="text-[13px] text-gray-400 leading-relaxed mt-1.5">{opt.desc}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* ===== Канали зв'язку ===== */}
                            <div>
                                <h2 className="text-[16px] font-bold text-gray-900 mb-5">Канали зв'язку</h2>
                                <div className="space-y-4">
                                    {channelOptions.map((opt) => (
                                        <label key={opt.key} className="flex items-center gap-3.5 cursor-pointer group">
                                            <input 
                                                type="checkbox" 
                                                className="hidden" 
                                                checked={preferences[opt.key]} 
                                                onChange={() => handleToggle(opt.key)} 
                                            />
                                            {/* Кастомний чекбокс */}
                                            <div className={`w-[22px] h-[22px] rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                                preferences[opt.key] ? 'bg-[#2bb35a] border-[#2bb35a]' : 'border-gray-300 group-hover:border-[#2bb35a]'
                                            }`}>
                                                {preferences[opt.key] && (
                                                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </div>
                                            <span className="text-[14px] text-gray-700">{opt.title}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Кнопка Зберегти */}
                        <div className="mt-10 pt-6 border-t border-gray-100">
                            <button
                                onClick={handleSave}
                                className="bg-[#2bb35a] hover:bg-[#23994c] text-white font-semibold text-[14px] px-8 py-3 rounded-xl transition shadow-sm w-full sm:w-auto min-w-[140px]"
                            >
                                {isSaving ? 'Збережено ✓' : 'Зберегти'}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}