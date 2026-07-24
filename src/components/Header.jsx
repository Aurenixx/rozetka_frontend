// src/components/Header.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";
import useCartStore from "../stores/cartStore";
import MobileMenu from "./MobileMenu";

const getRoleValues = (value) => {
    if (!value) return [];
    if (typeof value === "string") return [value.toLowerCase()];
    if (typeof value === "number") return [String(value)];
    if (typeof value === "boolean") return [String(value)];
    if (Array.isArray(value)) return value.flatMap((item) => getRoleValues(item));
    if (typeof value === "object") {
        return Object.values(value).flatMap((item) => getRoleValues(item));
    }
    return [];
};

const isAdminCustomer = (customer) => {
    if (!customer) return false;
    const roleCandidates = [
        customer?.role,
        customer?.roles,
        customer?.userRole,
        customer?.roleName,
        customer?.type,
        customer?.role?.name,
        customer?.role?.title,
        customer?.user?.role,
        customer?.user?.roles,
        customer?.user?.role?.name,
        customer?.user?.role?.title,
        customer?.data?.role,
        customer?.data?.roles,
        customer?.data?.role?.name,
        customer?.data?.role?.title,
    ];
    const normalizedRoleValues = Array.from(new Set(roleCandidates.flatMap(getRoleValues)));
    return Boolean(
        customer.isAdmin === true ||
        customer.admin === true ||
        normalizedRoleValues.some((value) => value.includes("admin") || value === "1" || value === "true")
    );
};

export default function Header() {
    const { customer, logout } = useAuthStore();
    const { cartItems } = useCartStore();
    const navigate = useNavigate();

    // Стан для відкриття/закриття мобільного меню
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // 1. Стан для збереження тексту пошуку
    const [searchQuery, setSearchQuery] = useState("");

    // Рахуємо кількість товарів у кошику
    const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // Функція для виходу з акаунту
    const handleLogout = () => {
        logout();
        navigate("/");
    };

    // 2. Функція обробки пошуку
    const handleSearch = (e) => {
        e.preventDefault();
        const query = searchQuery.trim().toLowerCase();
        if (!query) return;

        // Якщо користувач вводить admin, адмін, админ або /admin /адмін /админ
        const adminQuery = ["admin", "адмін", "админ", "/admin", "/адмін", "/админ"];
        if (adminQuery.includes(query)) {
            navigate("/admin");
            return;
        }

        navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
    };

    return (
        <>
            <header className="bg-[#f6f2fe] h-[52px] border-b border-gray-200 px-4 flex items-center shadow-sm sticky top-0 z-40">
                <div className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4">

                    {/* ЛІВА ЧАСТИНА */}
                    <div className="flex items-center gap-4 shrink-0">
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            className="text-gray-600 hover:text-gray-900 transition p-1"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        <Link to="/" className="flex items-center">
                            <img src="/img/Group 90.png" className="h-10 object-contain" alt="Froggy Place" />
                        </Link>
                    </div>

                    {/* ЦЕНТРАЛЬНА ЧАСТИНА: Кнопка "Каталог" + Пошук */}
                    <div className="flex flex-1 max-w-[750px] items-center gap-3">

                        <Link
                            to="/categories-menu"
                            className="bg-white border border-[#9333ea] text-gray-800 text-[13px] font-medium px-3.5 py-1.5 rounded-xl flex items-center gap-2 hover:bg-purple-50/50 transition h-9 shrink-0 shadow-sm"
                        >
                            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" />
                            </svg>
                            Каталог
                        </Link>

                        {/* 3. Огортаємо пошук у форму, щоб працював Enter та клік на кнопку */}
                        <form onSubmit={handleSearch} className="relative flex-1 flex items-center bg-white border border-gray-300 rounded-full pl-3.5 pr-1 py-0.5 h-9 focus-within:border-[#42b44d] transition">
                            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Пошук товарів..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)} // Зберігаємо текст в стейт
                                className="w-full bg-transparent text-xs text-gray-700 px-2 outline-none placeholder-gray-400"
                            />
                            <button type="submit" className="bg-[#42b44d] text-white text-[12px] font-medium px-5 h-7 rounded-full hover:bg-[#39a343] transition shrink-0">
                                Знайти
                            </button>
                        </form>
                    </div>

                    {/* ПРАВА ЧАСТИНА (без змін) */}
                    <div className="flex items-center gap-3 text-gray-600 shrink-0">
                        <Link to="/wishlist" className="hover:text-[#42b44d] transition p-1" title="Список бажань">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </Link>

                        {customer ? (
                            <>
                                {isAdminCustomer(customer) && (
                                    <button
                                        onClick={() => navigate("/admin")}
                                        className="inline-flex items-center gap-2 bg-[#2563eb] text-white text-[12px] font-semibold px-3 py-2 rounded-full hover:bg-[#1e40af] transition"
                                        title="Адмінка"
                                    >
                                        Адмінка
                                    </button>
                                )}

                                <Link to="/profile" className="flex items-center gap-1.5 text-[#42b44d] transition p-1 hover:text-[#39a343]" title="Мій профіль">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span className="text-xs font-bold hidden sm:block">{customer.firstName}</span>
                                </Link>
                            </>
                        ) : (
                            <button onClick={() => navigate("/login")} className="hover:text-[#42b44d] transition p-1" title="Увійти">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </button>
                        )}

                        <Link to="/cart" className="hover:text-[#42b44d] transition p-1 relative" title="Кошик">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                            </svg>
                            {totalItemsCount > 0 && (
                                <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-[#22c55e] rounded-full border-2 border-[#f6f2fe]"></span>
                            )}
                        </Link>

                        <button className="hover:text-[#42b44d] transition p-1" title="Сповіщення">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>

                        {customer && (
                            <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition p-1 ml-1" title="Вийти">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </header>

            <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}