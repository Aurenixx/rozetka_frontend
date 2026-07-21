import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Повний список навігації для бокового меню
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
    { name: "Гаманець", path: "/wallet", icon: <><path d="M21 12V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-5m-4 0h4" /><path d="M17 12a2 2 0 11-4 0 2 2 0 014 0z" /></>, isActive: true }, // Активний пункт
    { name: "Підписки", path: "/subscriptions", icon: <><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></>, isActive: false },
];

export default function WalletPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору

    // Мокові дані карток (як на фото)
    const [cards, setCards] = useState([
        { id: 1, bank: 'АТ "УНІВЕРСАЛ БАНК"', type: 'visa', number: '1872', isPrimary: true },
        { id: 2, bank: 'АТ "УНІВЕРСАЛ БАНК"', type: 'mastercard', number: '1872', isPrimary: false },
    ]);

    // Стан для модального вікна додавання картки
    const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);

    // Закриття модалки по Escape та блокування скролу
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isAddCardModalOpen) {
                setIsAddCardModalOpen(false);
            }
        };
        if (isAddCardModalOpen) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isAddCardModalOpen]);

    const makePrimary = (id) => {
        setCards(cards.map(card => ({
            ...card,
            isPrimary: card.id === id
        })));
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
                .animate-fadeSlideIn {
                    animation: fadeSlideIn 0.3s ease-out forwards;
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
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6 mt-1">Гаманець</h1>

                    {/* Сітка карток */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                        
                        {cards.map((card) => (
                            <div key={card.id} className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 flex flex-col min-h-[160px] hover:shadow-md transition-shadow">
                                {/* Шапка картки (Банк + Лого) */}
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-[11px] font-semibold text-gray-400 tracking-wider">
                                        {card.bank}
                                    </span>
                                    {card.type === 'visa' ? (
                                        <span className="text-[#1434CB] font-bold text-xl italic tracking-tighter select-none">VISA</span>
                                    ) : (
                                        <div className="flex -space-x-2 select-none">
                                            <div className="w-6 h-6 rounded-full bg-[#EB001B] mix-blend-multiply opacity-90"></div>
                                            <div className="w-6 h-6 rounded-full bg-[#F79E1B] mix-blend-multiply opacity-90"></div>
                                        </div>
                                    )}
                                </div>

                                {/* Номер картки */}
                                <div className="text-[17px] font-mono font-medium text-gray-800 tracking-[0.2em] mb-6">
                                    •••• •••• •••• {card.number}
                                </div>

                                {/* Футер картки (Кнопка + Статус) */}
                                <div className="flex justify-between items-center mt-auto">
                                    <button 
                                        onClick={() => makePrimary(card.id)}
                                        className={`text-[14px] font-medium transition ${
                                            card.isPrimary ? "text-[#2bb35a] cursor-default" : "text-[#2bb35a] hover:text-[#23994c]"
                                        }`}
                                    >
                                        Зробити основною
                                    </button>
                                    
                                    {card.isPrimary && (
                                        <span className="bg-[#eafbef] text-[#1f7a33] text-[12px] font-semibold px-3.5 py-1.5 rounded-full select-none">
                                            Основна
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Кнопка "Додати картку" */}
                        <button 
                            onClick={() => setIsAddCardModalOpen(true)}
                            className="border-2 border-dashed border-gray-200 rounded-[20px] flex flex-col items-center justify-center p-6 min-h-[160px] hover:border-[#2bb35a] hover:bg-green-50/30 hover:text-[#2bb35a] transition-all group text-gray-400 focus:outline-none"
                        >
                            <div className="w-10 h-10 border border-current rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <span className="text-[14px] font-medium">Додати картку</span>
                        </button>

                    </div>

                    {/* Інформаційний блок: Безпека ваших даних */}
                    <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-6 mt-2">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-2">Безпека ваших даних</h3>
                        <p className="text-[14px] text-gray-500 leading-relaxed max-w-[900px]">
                            Ваші платіжні дані захищені шифруванням. Ми не зберігаємо повні номери карток — тільки останні 4 цифри для ідентифікації. Всі транзакції проходять через захищений протокол SSL/TLS.
                        </p>
                    </div>

                </main>
            </div>

            {/* ============ MODAL: ДОДАТИ КАРТКУ ============ */}
            {isAddCardModalOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 transition-opacity"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setIsAddCardModalOpen(false);
                    }}
                >
                    <div className="bg-white w-full max-w-[500px] rounded-[24px] shadow-2xl overflow-hidden animate-fadeSlideIn">
                        
                        {/* Header */}
                        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                            <h2 className="text-[20px] font-extrabold text-gray-900">Додати картку</h2>
                            <button
                                onClick={() => setIsAddCardModalOpen(false)}
                                className="text-gray-400 hover:text-gray-700 transition"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Body / Form */}
                        <div className="p-8 space-y-6">
                            <div>
                                <label className="text-[13px] text-gray-500 font-medium block mb-2">Номер картки</label>
                                <input
                                    type="text"
                                    placeholder="•••• •••• •••• ••••"
                                    maxLength="19"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition placeholder-gray-300"
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="text-[13px] text-gray-500 font-medium block mb-2">Термін дії</label>
                                    <input
                                        type="text"
                                        placeholder="ММ/ГГ"
                                        maxLength="5"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition placeholder-gray-300"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="text-[13px] text-gray-500 font-medium block mb-2">CVV</label>
                                    <input
                                        type="password"
                                        placeholder="•••"
                                        maxLength="3"
                                        className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition placeholder-gray-300"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[13px] text-gray-500 font-medium block mb-2">Ім'я власника</label>
                                <input
                                    type="text"
                                    placeholder="ІМ'Я ПРІЗВИЩЕ"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#2bb35a] focus:ring-1 focus:ring-[#2bb35a] transition placeholder-gray-300 uppercase"
                                />
                            </div>

                            <div className="flex items-center gap-3 pt-1 pb-2">
                                <input 
                                    type="checkbox" 
                                    id="makePrimaryModal"
                                    className="w-5 h-5 rounded border-gray-300 text-[#2bb35a] focus:ring-[#2bb35a] cursor-pointer"
                                />
                                <label htmlFor="makePrimaryModal" className="text-[14px] text-gray-700 cursor-pointer select-none font-medium">
                                    Зробити основною
                                </label>
                            </div>

                            {/* Footer / Buttons */}
                            <div className="grid grid-cols-2 gap-4 pt-2">
                                <button
                                    onClick={() => setIsAddCardModalOpen(false)}
                                    className="w-full bg-white border border-gray-200 text-gray-700 font-semibold text-[15px] py-3.5 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition"
                                >
                                    Скасувати
                                </button>
                                <button
                                    className="w-full bg-[#2bb35a] hover:bg-[#23994c] text-white font-semibold text-[15px] py-3.5 rounded-xl transition shadow-sm"
                                >
                                    Додати картку
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}