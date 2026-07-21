import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (тонкі іконки)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Кошик", path: "/cart", icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: true }, // Активний пункт
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

export default function WishlistPage() {
    const { customer } = useAuthStore(); // ДОДАНО: отримуємо дані користувача

    // Імітація даних для відображення як на фотографії
    const [wishlists, setWishlists] = useState([
        { 
            id: 'main', 
            name: 'Основний', 
            items: [
                { id: 1, color: 'bg-[#5b6651]' }, // Оливковий
                { id: 2, color: 'bg-[#e5e5e5]' }, // Світло-сірий
                { id: 3, color: 'bg-[#eab308]' }, // Гірчичний (жовтий)
                { id: 4, color: 'bg-[#e2e8f0]' }, // Сіро-блакитний
                { id: 5, color: 'bg-[#27272a]' }, // Темно-сірий
            ] 
        },
        { 
            id: 'main2', 
            name: 'Основний2', 
            items: [] 
        }
    ]);

    const addWishlist = () => {
        const name = prompt('Назва нового списку бажань:', 'Новий список');
        if (name?.trim()) {
            setWishlists([...wishlists, { id: Date.now().toString(), name: name.trim(), items: [] }]);
        }
    };

    const removeWishlist = (id) => {
        if(window.confirm('Видалити цей список бажань?')) {
            setWishlists(wishlists.filter(w => w.id !== id));
        }
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-10 font-sans">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
                
                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    {/* Картка користувача */}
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
                                            {/* Зменшені тонкі іконки: w-4 h-4 (16px) */}
                                            <svg className={`w-4 h-4 ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                                                {item.icon}
                                            </svg>
                                            <span className={`text-[14px] ${item.isActive ? 'font-semibold' : 'font-medium'}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        {/* Дуже маленькі стрілочки: w-[10px] h-[10px] */}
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
                    
                    {/* Заголовок сторінки та кнопка додавання */}
                    <div className="flex items-center justify-between mb-6 mt-2">
                        <h1 className="text-2xl font-bold text-gray-900">Списки бажань</h1>
                        <button onClick={addWishlist} className="text-[#2bb35a] hover:text-[#23994c] transition p-1" title="Створити новий список">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                        </button>
                    </div>

                    {/* Списки бажань (Картки) */}
                    <div className="space-y-4">
                        {wishlists.map(wl => (
                            <div key={wl.id} className="bg-white rounded-[20px] border border-gray-200 shadow-sm p-6">
                                {/* Шапка картки */}
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h2 className="text-[16px] font-bold text-gray-900">{wl.name}</h2>
                                        <p className="text-[13px] text-gray-400 mt-1">Кількість товарів: {wl.items.length}</p>
                                    </div>
                                    <button 
                                        className="text-gray-400 hover:text-gray-600 transition p-1"
                                        onClick={() => removeWishlist(wl.id)}
                                        title="Опції"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                    </button>
                                </div>
                                
                                {/* Вміст картки */}
                                {wl.items.length === 0 ? (
                                    <div className="py-6 text-center text-[13px] text-gray-400">
                                        Список бажань порожній
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-4 mt-2">
                                        {wl.items.map(item => (
                                            <div 
                                                key={item.id} 
                                                className={`w-[84px] h-[84px] ${item.color} rounded-2xl flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition`}
                                            >
                                                {/* Іконка кубика (товару) */}
                                                <svg className="w-[26px] h-[26px] text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.25">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22.08V12" />
                                                </svg>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                </main>
            </div>
        </div>
    );
}