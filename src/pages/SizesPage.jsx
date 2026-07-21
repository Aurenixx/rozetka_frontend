import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (додано "Розміри" та "Посилки")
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
    { name: "Розміри", path: "/sizes", icon: <><path d="M4 6h16M4 10h16M4 14h16M4 18h7" /></>, isActive: true }, // Активний пункт
    { name: "Посилки", path: "/parcels", icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>, isActive: false },
];

export default function SizesPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору

    // Стейт для перемикання між порожнім станом і формою
    const [isFormVisible, setIsFormVisible] = useState(false);
    // Стейт для акордеону додаткових вимірів
    const [isExtraOpen, setIsExtraOpen] = useState(false);
    // Стейт для модалки з інструкцією
    const [isMeasureModalOpen, setIsMeasureModalOpen] = useState(false);
    // Стейт для імітації збереження
    const [isSaving, setIsSaving] = useState(false);

    // Закриття модалки по Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isMeasureModalOpen) {
                setIsMeasureModalOpen(false);
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMeasureModalOpen]);

    // Блокування скролу коли модалка відкрита
    useEffect(() => {
        if (isMeasureModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [isMeasureModalOpen]);

    const handleSave = () => {
        setIsSaving(true);
        // Імітація запиту на сервер
        setTimeout(() => setIsSaving(false), 1200);
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <style>{`
                @keyframes fadeSlideIn {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .page-enter { animation: fadeSlideIn 0.38s ease both; }
                
                .acc-arrow { transition: transform 0.3s ease; }
                .acc-arrow.open { transform: rotate(180deg); }
                
                .accordion-body {
                    overflow: hidden;
                    transition: max-height 0.4s ease, opacity 0.4s ease;
                }
                .accordion-body.closed { max-height: 0; opacity: 0; }
                .accordion-body.open { max-height: 500px; opacity: 1; }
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
                    <h1 className="text-[22px] font-bold text-gray-900 mb-4 mt-1">Розміри</h1>

                    <div className="flex items-center gap-4 mb-5">
                        <button
                            onClick={() => setIsMeasureModalOpen(true)}
                            className="flex items-center gap-1.5 text-[14px] text-gray-700 hover:text-[#2bb35a] transition font-medium"
                        >
                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Як зробити виміри
                        </button>
                        
                        <button
                            onClick={() => setIsFormVisible(true)}
                            className={`border border-[#2bb35a] text-[#1f7a33] text-[13px] font-semibold px-5 py-1.5 rounded-full hover:bg-[#eafbef] transition ${isFormVisible ? 'hidden' : 'block'}`}
                        >
                            Створити профіль
                        </button>
                    </div>

                    {/* ===== CONDITIONAL RENDER: EMPTY STATE OR FORM ===== */}
                    {!isFormVisible ? (
                        <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-12 flex flex-col items-center text-center max-w-[1000px]">
                            <h2 className="text-[20px] font-extrabold text-gray-900 mb-6">Профілі відсутні</h2>
                            
                            <div className="w-40 h-40 mb-5 select-none">
                                <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-sm">
                                    <path d="M40 95 C40 82 50 74 70 74 C90 74 100 82 100 95 L104 128 L36 128 Z" fill="#6d4fc9" />
                                    <path d="M40 92 C48 100 60 100 70 94 C80 100 92 100 100 92 L98 104 C88 110 78 108 70 102 C62 108 52 110 42 104 Z" fill="#5c3fb8" />
                                    <circle cx="70" cy="55" r="30" fill="#4fae5e" />
                                    <circle cx="54" cy="34" r="10" fill="#4fae5e" />
                                    <circle cx="86" cy="34" r="10" fill="#4fae5e" />
                                    <rect x="42" y="30" width="24" height="12" rx="5" fill="#1c1231" />
                                    <rect x="74" y="30" width="24" height="12" rx="5" fill="#1c1231" />
                                    <rect x="66" y="33" width="8" height="4" fill="#1c1231" />
                                    <path d="M42 33 L30 30" stroke="#1c1231" strokeWidth="2.5" strokeLinecap="round" />
                                    <path d="M98 33 L110 30" stroke="#1c1231" strokeWidth="2.5" strokeLinecap="round" />
                                    <path d="M58 68 Q70 74 82 68" fill="none" stroke="#1c1231" strokeWidth="2.5" strokeLinecap="round" />
                                    <circle cx="50" cy="60" r="4" fill="#bff0c9" opacity=".7" />
                                    <circle cx="90" cy="60" r="4" fill="#bff0c9" opacity=".7" />
                                </svg>
                            </div>
                            
                            <p className="text-[14px] text-gray-400 mb-8">Ви ще не створювали профілів з розмірами одягу</p>
                            
                            <button
                                onClick={() => setIsFormVisible(true)}
                                className="bg-[#2bb35a] hover:bg-[#23994c] text-white font-semibold text-[15px] px-8 py-3.5 rounded-xl transition shadow-sm"
                            >
                                Створити профіль
                            </button>
                        </div>
                    ) : (
                        <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 sm:p-8 max-w-[760px] animate-fadeSlideIn">
                            <div className="mb-6">
                                <label className="text-[12px] text-gray-400 font-medium block mb-2">Назва профілю</label>
                                <input
                                    type="text"
                                    defaultValue="Мій профіль"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] font-medium text-gray-900 focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition"
                                />
                            </div>

                            <h3 className="text-[16px] font-bold text-gray-900 mb-4">Основні виміри</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-4">
                                {/* Inputs */}
                                {[
                                    { label: 'Обхват грудей, см' },
                                    { label: 'Обхват талії, см' },
                                    { label: 'Обхват стегон, см' },
                                    { label: 'Ширина плеча, см' },
                                    { label: 'Довжина устілки' },
                                    { label: 'Зріст, см' },
                                ].map((field, idx) => (
                                    <div key={idx}>
                                        <label className="text-[12px] text-gray-400 font-medium block mb-1.5">{field.label}</label>
                                        <input
                                            type="number"
                                            placeholder="0"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition"
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Accordion for extra measurements */}
                            <div className="border-t border-gray-100 mt-6 pt-5">
                                <button
                                    onClick={() => setIsExtraOpen(!isExtraOpen)}
                                    className="w-full flex items-center justify-between text-[14px] font-semibold text-gray-800 hover:text-[#2bb35a] transition-colors focus:outline-none"
                                >
                                    Додаткові виміри
                                    <svg className={`acc-arrow w-4 h-4 text-gray-400 ${isExtraOpen ? 'open' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div className={`accordion-body ${isExtraOpen ? 'open' : 'closed'}`}>
                                    <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
                                        {[
                                            { label: 'Довжина рукава, см' },
                                            { label: 'Довжина ноги, см' },
                                            { label: 'Обхват шиї, см' },
                                        ].map((field, idx) => (
                                            <div key={idx}>
                                                <label className="text-[12px] text-gray-400 font-medium block mb-1.5">{field.label}</label>
                                                <input
                                                    type="number"
                                                    placeholder="0"
                                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-8">
                                <button
                                    onClick={handleSave}
                                    className="bg-[#2bb35a] hover:bg-[#23994c] text-white font-semibold text-[14px] px-8 py-3 rounded-xl transition shadow-sm min-w-[170px]"
                                >
                                    {isSaving ? 'Збережено ✓' : 'Зберегти профіль'}
                                </button>
                                <button
                                    onClick={() => setIsFormVisible(false)}
                                    className="bg-white border border-gray-200 text-gray-700 hover:border-gray-300 text-[14px] font-medium px-8 py-3 rounded-xl transition"
                                >
                                    Скасувати
                                </button>
                            </div>
                        </div>
                    )}
                </main>
            </div>

            {/* ============ MEASURE HOW-TO MODAL ============ */}
            {isMeasureModalOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-start justify-center overflow-y-auto py-10 px-4 transition-opacity"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setIsMeasureModalOpen(false);
                    }}
                >
                    <div className="bg-white w-full max-w-[850px] rounded-[24px] shadow-2xl overflow-hidden animate-fadeSlideIn my-auto">
                        
                        {/* Modal Header */}
                        <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <h2 className="text-[20px] font-extrabold text-gray-900">Як зробити виміри</h2>
                            <button
                                onClick={() => setIsMeasureModalOpen(false)}
                                className="text-gray-400 hover:text-gray-700 transition p-1 bg-gray-50 hover:bg-gray-100 rounded-full"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8">
                            
                            {/* Section 1: Body Measurements */}
                            <h3 className="text-[16px] font-bold text-gray-900 mb-6">Як правильно знімати мірки</h3>
                            <div className="flex flex-col md:flex-row gap-8 mb-10">
                                
                                {/* Body silhouettes */}
                                <div className="flex items-start justify-center gap-4 shrink-0 mt-2">
                                    <svg viewBox="0 0 90 220" className="w-[110px] drop-shadow-sm">
                                        <circle cx="45" cy="20" r="12" fill="#f2c9a3" />
                                        <path d="M28 8 Q45 -4 62 8 L64 30 Q45 22 26 30 Z" fill="#3a2a20" />
                                        <path d="M30 34 Q45 30 60 34 L66 90 Q45 100 24 90 Z" fill="#c9c2e0" />
                                        <path d="M24 90 Q45 100 66 90 L70 140 Q45 150 20 140 Z" fill="#8f9bd6" />
                                        <rect x="18" y="140" width="12" height="60" rx="5" fill="#f2c9a3" />
                                        <rect x="60" y="140" width="12" height="60" rx="5" fill="#f2c9a3" />
                                        <circle cx="45" cy="42" r="8" fill="#2bb35a" />
                                        <text x="45" y="46" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">1</text>
                                        <circle cx="45" cy="72" r="8" fill="#2bb35a" />
                                        <text x="45" y="76" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">2</text>
                                        <circle cx="62" cy="36" r="8" fill="#2bb35a" />
                                        <text x="62" y="40" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">3</text>
                                        <circle cx="45" cy="95" r="8" fill="#2bb35a" />
                                        <text x="45" y="99" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">4</text>
                                        <circle cx="18" cy="150" r="8" fill="#2bb35a" />
                                        <text x="18" y="154" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">6</text>
                                    </svg>
                                    <svg viewBox="0 0 90 220" className="w-[110px] drop-shadow-sm">
                                        <circle cx="45" cy="20" r="12" fill="#f2c9a3" />
                                        <path d="M45 8 Q30 8 30 16 L30 20 Q45 14 60 20 L60 16 Q60 8 45 8 Z" fill="#2b2118" />
                                        <path d="M26 34 Q45 26 64 34 L70 90 Q45 100 20 90 Z" fill="#9fb9c9" />
                                        <rect x="16" y="90" width="14" height="70" rx="5" fill="#9fb9c9" />
                                        <rect x="60" y="90" width="14" height="70" rx="5" fill="#9fb9c9" />
                                        <circle cx="45" cy="42" r="8" fill="#2bb35a" />
                                        <text x="45" y="46" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">7</text>
                                        <circle cx="66" cy="36" r="8" fill="#2bb35a" />
                                        <text x="66" y="40" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">3</text>
                                        <circle cx="70" cy="120" r="8" fill="#2bb35a" />
                                        <text x="70" y="124" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">5</text>
                                    </svg>
                                </div>

                                <div className="space-y-4 text-[14px] text-gray-700 leading-relaxed">
                                    <p>1. <span className="font-bold text-gray-900">Обхват грудей.</span> Оберніть сантиметр навколо найоб'ємнішої і виступаючої частини грудей, наполовину вдихніть і зафіксуйте обсяг.</p>
                                    <p>2. <span className="font-bold text-gray-900">Обхват талії.</span> Оберніть сантиметр навколо найтоншої частини талії, вимірюйте напіввидихаючи. Не втягуйте і не надувайте живіт під час вимірювання.</p>
                                    <p>3. <span className="font-bold text-gray-900">Ширина плеча.</span> Тримаючи сантиметр перед собою, зафіксуйте відстань від краю одного плеча до краю іншого. Не потрібно обертати плечі по колу, для цієї мірки потрібен «напівобхват».</p>
                                    <p>4. <span className="font-bold text-gray-900">Обхват стегон.</span> Вимірюється по найоб'ємнішій частині сідниць, приблизно на рівні кульшових суглобів.</p>
                                    <p>5. <span className="font-bold text-gray-900">Довжина рукава.</span> Витягнувши руку наполовину, або тримаючи прямо, але ні в якому разі, не згинаючи, виміряйте відстань від плеча до зап'ястя.</p>
                                    <p>6. <span className="font-bold text-gray-900">Довжина ноги.</span> Стоячи прямо, виміряйте відстань від паху до кісточки на щиколотці.</p>
                                    <p>7. <span className="font-bold text-gray-900">Обхват шиї.</span> Вимірюється основа шиї безпосередньо над ключицею.</p>
                                </div>
                            </div>

                            <hr className="border-gray-100 my-8" />

                            {/* Section 2: Foot Measurements */}
                            <h3 className="text-[16px] font-bold text-gray-900 mb-6">Як правильно виміряти довжину стопи</h3>
                            <div className="flex flex-col md:flex-row gap-8">
                                
                                {/* Grid of foot icons */}
                                <div className="grid grid-cols-2 gap-4 shrink-0 h-fit">
                                    <div className="relative bg-[#eafbef] rounded-2xl w-[110px] h-[100px] flex items-center justify-center border border-[#d1f4db]">
                                        <span className="text-[42px]" style={{ transform: "scaleX(-1)" }}>🦶</span>
                                        <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#2bb35a] text-white text-[12px] font-bold flex items-center justify-center shadow-sm">✓</span>
                                    </div>
                                    <div className="relative bg-[#eafbef] rounded-2xl w-[110px] h-[100px] flex items-center justify-center border border-[#d1f4db]">
                                        <span className="text-[42px]">🦶</span>
                                        <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#2bb35a] text-white text-[12px] font-bold flex items-center justify-center shadow-sm">✓</span>
                                    </div>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={`bad-${i}`} className="relative bg-red-50 rounded-2xl w-[110px] h-[100px] flex items-center justify-center border border-red-100">
                                            <span className="text-[42px]" style={{ transform: i % 2 === 0 ? "" : "scaleX(-1)", rotate: i > 2 ? "-15deg" : "15deg" }}>🦶</span>
                                            <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-red-500 text-white text-[12px] font-bold flex items-center justify-center shadow-sm">✕</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="text-[14px] text-gray-700 leading-relaxed">
                                    <p className="mb-4">Встаньте на аркуш паперу і обведіть стопу олівцем або ручкою.</p>
                                    <p className="mb-6">Виміряйте відстань від однієї крайньої точки до іншої.</p>
                                    
                                    <div className="bg-[#eafbef] border border-[#d1f4db] rounded-xl px-5 py-4 text-[#1f7a33] mb-6">
                                        Примітка: Вимірювання найкраще проводити наприкінці дня, коли розмір ноги максимальний (наприкінці дня до ніг приливає кров, і розмір стопи збільшується)
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <p>1. Витягніть устілку із взуття, що є для вас найбільш зручним. Виміряйте її довжину</p>
                                        <p>2. Якщо устілка не виймається, одягніть шкарпетку бажаної товщини (влітку шкарпетка має бути тоншою, взимку — товщішою), станьте на аркуш паперу та обведіть стопу олівцем або ручкою</p>
                                        <p>3. Візьміть лінійку і виміряйте відстань від однієї крайньої точки до іншої (від п'яти до пальця, що виступає найбільше). Зробіть те саме з другою ногою. За основу візьміть найбільше значення</p>
                                        <p>4. Округліть отриманий результат і знайдіть свій розмір у таблиці відповідного бренду</p>
                                        <p>5. Під час вибору розміру необхідно звернути увагу на повноту ноги. Якщо повноту в моделі не вказано, отже взуття середньої (нормальної) повноти</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}