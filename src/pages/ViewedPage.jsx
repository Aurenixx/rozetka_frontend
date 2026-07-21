import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useViewedStore from "../stores/viewedStore"; // Стор для управління переглянутими товарами
import useAuthStore from "../stores/authStore"; // Стор для даних користувача

// Дані навігації для бокового меню (тонкі іконки, як на інших сторінках)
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
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: true }, // Активний пункт
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

export default function ViewedPage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору
    const { viewedItems, isLoading, fetchViewedProducts, clearAllViewed, removeViewedItem } = useViewedStore();

    useEffect(() => {
        if (fetchViewedProducts) {
            fetchViewedProducts();
        }
    }, [fetchViewedProducts]);

    // Мокові дані для ідеального відображення дизайну (як на фото)
    const mockDisplayProducts = [
        { id: 1, name: "Набір подушок Sleepingo Антиалергенне волокно...", price: "459", reviews: 1989, icon: "🛏️", bg: "bg-[#eff2fc]", liked: true },
        { id: 2, name: "Набір подушок Sni Design SoftDreams Штучний шовк...", price: "599", reviews: 435, icon: "🛏️", bg: "bg-[#faf5fc]", liked: false },
        { id: 3, name: "Подушка Руно Grey Cat антиалергенне волокно...", price: "329", reviews: 250, icon: "🐱", bg: "bg-[#fdf4ff]", liked: false },
        { id: 4, name: "Пухова подушка MirSon №1801 Bio-Beige 90% пух...", price: "1 009", reviews: 67, icon: "🌿", bg: "bg-[#fefce8]", liked: false },
        { id: 5, name: "Подушка MirSon 1506 Royal Pearl DeLuxe memory...", price: "1 669", reviews: 30, icon: "🛏️", bg: "bg-[#eff2fc]", liked: false },
        { id: 6, name: "Подушка ортопедична HighFoam Dreamlight 49x...", price: "1 029", reviews: 24, icon: "🧠", bg: "bg-[#eff2fc]", liked: false },
        { id: 7, name: "Подушка Sonex ортопедична Relax+ 50x...", price: "554", reviews: 328, icon: "🛏️", bg: "bg-[#e5fcf4]", liked: false },
        { id: 8, name: "Подушка MirSon 1505 Camica DeLuxe memory...", price: "1 669", reviews: 23, icon: "🌙", bg: "bg-[#fefce8]", liked: false },
        { id: 9, name: "Декоративна подушка Wave (комплект 2 шт.)...", price: "1 890", reviews: 21, icon: "🌱", bg: "bg-[#f0fdf4]", liked: false },
        { id: 10, name: "Подушка ортопедична IDEA Антиалергенне вол...", price: "785", reviews: 25, icon: "🩹", bg: "bg-[#f8fafc]", liked: false },
        { id: 11, name: "Гібридна подушка з пам'яттю Sonex Frost Cu...", price: "1 260", reviews: 18, icon: "🛏️", bg: "bg-[#eff2fc]", liked: false },
        { id: 12, name: "Подушка декоративна Home Line сіліком 60x4...", price: "180", reviews: 8, icon: "🎨", bg: "bg-[#fdf4ff]", liked: false },
    ];

    // Використовуємо реальні дані, якщо вони є, або мокові, щоб зберегти гарний вигляд
    const displayItems = viewedItems?.length > 0 ? viewedItems : mockDisplayProducts;

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
                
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

                {/* ====== ОСНОВНА ЧАСТИНА ====== */}
                <main className="flex-1 min-w-0 w-full flex flex-col">
                    
                    {/* Заголовок та кнопка "Очистити" */}
                    <div className="flex items-center justify-between mb-6">
                        <h1 className="text-[22px] font-bold text-gray-900">Переглянуті товари</h1>

                        {displayItems.length > 0 && (
                            <button
                                onClick={clearAllViewed}
                                className="bg-white border border-gray-200 text-gray-700 hover:border-gray-300 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-all shadow-sm"
                            >
                                Очистити всі
                            </button>
                        )}
                    </div>

                    {isLoading ? (
                        <div className="text-center py-16">
                            <h2 className="text-gray-500 text-sm">Завантаження...</h2>
                        </div>
                    ) : displayItems.length === 0 ? (
                        /* Стан, коли список порожній */
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center py-20">
                            <span className="text-6xl mb-4 block select-none">🐸</span>
                            <h2 className="text-[18px] font-bold text-gray-900 mb-2">Тут поки що порожньо</h2>
                            <p className="text-[14px] text-gray-500 max-w-sm mx-auto">
                                Товари, які ви переглядали, з'являтимуться тут.
                            </p>
                        </div>
                    ) : (
                        /* Сітка товарів */
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {displayItems.map((product) => (
                                <Link 
                                    key={product.id} 
                                    to={`/product/${product.id}`} 
                                    className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-4 block hover:shadow-md hover:border-[#2bb35a] transition duration-200 group relative"
                                >
                                    {/* Іконки зверху картки (Сердечко і Кошик/Видалити) */}
                                    <div className="flex justify-between items-start mb-3 relative z-10">
                                        <button 
                                            className={`transition ${product.liked ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`} 
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            <svg className="w-[18px] h-[18px]" fill={product.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>
                                        <button 
                                            className="text-gray-300 hover:text-gray-500 transition" 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if(removeViewedItem) removeViewedItem(product.id);
                                            }}
                                        >
                                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Зображення товару */}
                                    <div className={`h-[140px] ${product.bg || 'bg-gray-50'} rounded-[14px] flex items-center justify-center mb-4 text-[60px] group-hover:scale-[1.02] transition-transform`}>
                                        {product.icon || '📦'}
                                    </div>

                                    {/* Інформація про товар */}
                                    <p className="text-[13px] text-gray-800 leading-snug line-clamp-2 min-h-[36px] mb-2 group-hover:text-[#2bb35a] transition-colors">
                                        {product.name}
                                    </p>
                                    
                                    <div className="flex items-center gap-1.5 mb-3">
                                        <span className="text-[#facc15] text-[12px]">★★★★★</span>
                                        <span className="text-[12px] text-gray-400">({product.reviews || 0})</span>
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <span className="text-[18px] font-bold text-gray-900">{product.price} грн</span>
                                        <button 
                                            className="bg-[#2bb35a] text-white w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#23994c] transition shadow-sm" 
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                                            </svg>
                                        </button>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                </main>
            </div>
        </div>
    );
}