import React from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (тонкі іконки, як на попередніх сторінках)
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
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: true }, // Активний пункт
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

export default function PromotionsPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <style>{`
                @keyframes sadWobble {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-2deg); }
                    75% { transform: rotate(2deg); }
                }
                .animate-sad { animation: sadWobble 1s ease-in-out infinite; }

                @keyframes tearDrop {
                    0% { opacity: 0; transform: translateY(0); }
                    20% { opacity: 1; }
                    100% { opacity: 0; transform: translateY(10px); }
                }
                .tear { animation: tearDrop 1.8s ease-in infinite; }
                .tear.delay { animation-delay: .6s; }
            `}</style>

            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
                
                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#2bb35a] rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0">
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'A'}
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
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6 mt-1">Участь в акціях</h1>

                    <div className="w-full flex flex-col items-center justify-center pt-4">
                        <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-12 flex flex-col items-center text-center">
                            <h2 className="text-[22px] font-extrabold text-gray-900 mb-8">Список акцій пустий</h2>

                            {/* Crying frog illustration */}
                            <div className="w-40 h-40 mb-6 animate-sad select-none">
                                <svg viewBox="0 0 140 140" className="w-full h-full">
                                    {/* hoodie body */}
                                    <path d="M35 92 C35 78 45 68 70 68 C95 68 105 78 105 92 L110 130 L30 130 Z" fill="#6d4fc9" />
                                    {/* hood */}
                                    <path d="M40 70 C40 55 52 46 70 46 C88 46 100 55 100 70 L96 78 C90 72 82 68 70 68 C58 68 50 72 44 78 Z" fill="#5c3fb8" />
                                    {/* FP text */}
                                    <text x="70" y="112" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="20" fill="#eae4ff">| FP</text>

                                    {/* frog head */}
                                    <circle cx="70" cy="60" r="30" fill="#4fae5e" />
                                    {/* eye bumps */}
                                    <circle cx="54" cy="38" r="10" fill="#4fae5e" />
                                    <circle cx="86" cy="38" r="10" fill="#4fae5e" />
                                    <circle cx="54" cy="38" r="5.5" fill="#ffffff" />
                                    <circle cx="86" cy="38" r="5.5" fill="#ffffff" />

                                    {/* closed sad eyes (arcs) */}
                                    <path d="M50 37 Q54 41 58 37" fill="none" stroke="#1c1231" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M82 37 Q86 41 90 37" fill="none" stroke="#1c1231" strokeWidth="2" strokeLinecap="round" />

                                    {/* eyebrows (sad) */}
                                    <path d="M47 30 Q54 26 60 31" fill="none" stroke="#1c1231" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M93 30 Q86 26 80 31" fill="none" stroke="#1c1231" strokeWidth="2" strokeLinecap="round" />

                                    {/* mouth */}
                                    <path d="M58 72 Q70 64 82 72 Q70 78 58 72 Z" fill="#2c1b12" />

                                    {/* cheeks */}
                                    <circle cx="52" cy="62" r="4" fill="#f4a4a4" opacity=".6" />
                                    <circle cx="88" cy="62" r="4" fill="#f4a4a4" opacity=".6" />

                                    {/* tears */}
                                    <path className="tear" d="M48 44 q3 6 0 10 a3 3 0 0 1 -3 -3 q0 -4 3 -7z" fill="#38bdf8" />
                                    <path className="tear delay" d="M92 44 q3 6 0 10 a3 3 0 0 1 -3 -3 q0 -4 3 -7z" fill="#38bdf8" />
                                </svg>
                            </div>

                            <p className="text-[14px] text-gray-400 mb-2">Ви ще не брали участь в акціях</p>
                        </div>

                        <Link to="/search" className="mt-8 inline-block bg-[#2bb35a] hover:bg-[#23994c] text-white font-semibold text-[15px] px-8 py-3.5 rounded-xl transition shadow-sm">
                            Дивитися всі акції
                        </Link>
                    </div>

                </main>
            </div>
        </div>
    );
}