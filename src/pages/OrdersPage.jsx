import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useOrderStore from "../stores/orderStore";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (тонкі іконки)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: true },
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

export default function OrdersPage() {
    const { orders, isLoading, fetchMyOrders } = useOrderStore();
    const { customer } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedOrders, setExpandedOrders] = useState({});

    useEffect(() => {
        if (customer) fetchMyOrders();
    }, [customer, fetchMyOrders]);

    const toggleOrder = (orderId) => {
        setExpandedOrders((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
    };

    const filteredOrders = orders?.filter((order) => {
        if (!searchQuery) return true;
        return order.id.toString().includes(searchQuery) ||
            (order.items && order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase())));
    }) || [];

    const displayOrders = filteredOrders.length > 0 ? filteredOrders : [
        { id: "893078249", date: "15 травня 2026", status: "Виконано" },
        { id: "873653764", date: "2 грудня 2025", status: "Виконано" },
        { id: "816954857", date: "5 липня 2024", status: "Виконано" },
        { id: "893078250", date: "15 травня 2026", status: "Виконано" },
        { id: "893078251", date: "15 травня 2026", status: "В дорозі" },
    ];

    const getStatusClass = (status) => {
        if (status === "Виконано") return "text-[#2bb35a]";
        if (status === "В дорозі") return "text-[#f59e0b]";
        if (status === "Скасовано") return "text-[#ef4444]";
        return "text-[#2bb35a]";
    };

    if (!customer) return <div className="text-center mt-10">Будь ласка, увійдіть.</div>;

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-10 font-sans">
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
                                            item.isActive
                                                ? "bg-[#eafbef] text-[#2bb35a]"
                                                : "text-gray-600 hover:bg-gray-50"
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
                <main className="flex-1 min-w-0 w-full flex flex-col gap-6">
                    
                    <div className="bg-[#fffdf2] border border-[#f4e9b5] rounded-2xl p-5 flex flex-wrap md:flex-nowrap items-center gap-4 shadow-sm">
                        <div className="w-12 h-12 bg-[#eafbef] rounded-full flex items-center justify-center text-3xl shrink-0">🐸</div>
                        <p className="text-[14px] text-gray-700 flex-1">Отримуйте електронні чеки, гарантійні талони і персональну вигоду додавши свою електронну пошту!</p>
                        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
                            <input type="email" placeholder="Email" className="border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] w-full md:w-[220px] focus:outline-none focus:border-[#2bb35a] transition" />
                            <button className="bg-white border border-gray-300 text-gray-700 text-[14px] font-semibold px-6 py-2.5 rounded-lg hover:border-[#2bb35a] hover:text-[#2bb35a] transition">Додати</button>
                        </div>
                    </div>

                    <div className="bg-[#eafbef] rounded-2xl border border-[#d1f4db] shadow-sm p-5 flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="text-3xl text-[#2bb35a]">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                                </svg>
                            </div>
                            <p className="text-[14px] text-gray-800">Відстежуйте статус замовлення у застосунку Froggyplace</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="bg-black text-white px-4 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 hover:bg-gray-800 transition">
                                ▶ Google Play
                            </button>
                            <button className="bg-black text-white px-4 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 hover:bg-gray-800 transition">
                                 App Store
                            </button>
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 mt-2">Замовлення</h1>

                    <div className="flex flex-wrap md:flex-nowrap items-center gap-4">
                        <div className="relative flex-1 flex items-center bg-white border border-gray-300 rounded-full pl-4 pr-1.5 py-1.5 shadow-sm focus-within:border-[#2bb35a] transition">
                            <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Пошук за номером замовлення або товаром..."
                                className="w-full bg-transparent text-[14px] text-gray-700 px-3 outline-none placeholder-gray-400"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="bg-[#2bb35a] text-white text-[14px] font-medium px-6 py-2 rounded-full hover:bg-[#23994c] transition shrink-0">
                                Знайти
                            </button>
                        </div>
                        <div className="relative shrink-0">
                            <select className="appearance-none border border-gray-300 rounded-full text-[14px] pl-5 pr-10 py-2.5 bg-white text-gray-700 focus:outline-none focus:border-[#2bb35a] shadow-sm cursor-pointer min-w-[180px]">
                                <option>За весь час</option>
                                <option>Останній місяць</option>
                            </select>
                            <svg className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7 7" />
                            </svg>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3">
                        {displayOrders.map((order) => {
                            const isExpanded = !!expandedOrders[order.id];
                            return (
                                <div key={order.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                                    <button
                                        onClick={() => toggleOrder(order.id)}
                                        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition focus:outline-none"
                                    >
                                        <div>
                                            <p className="text-[15px] font-bold text-gray-900">№ {order.id} від {order.date}</p>
                                            <p className={`text-[13px] mt-1 font-medium ${getStatusClass(order.status)}`}>
                                                {order.status}
                                            </p>
                                        </div>
                                        <svg className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7 7" />
                                        </svg>
                                    </button>

                                    <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[500px] pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="border-t border-gray-100 pt-4 text-sm text-gray-600">
                                            Деталі вашого замовлення будуть тут.
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-col items-center mt-4 mb-8">
                        <button className="bg-white border border-gray-300 text-gray-800 text-[14px] font-semibold px-8 py-2.5 rounded-xl hover:border-[#2bb35a] hover:text-[#2bb35a] transition shadow-sm mb-6">
                            Показати ще
                        </button>
                        
                        <div className="flex items-center gap-2 text-[14px] text-gray-500">
                            <button className="p-1 hover:text-[#2bb35a] transition">←</button>
                            <button className="w-8 h-8 rounded-full bg-[#2bb35a] text-white font-semibold flex items-center justify-center">1</button>
                            <button className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition">2</button>
                            <button className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition">3</button>
                            <span className="px-1 tracking-widest">...</span>
                            <button className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition">8</button>
                            <button className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition">9</button>
                            <button className="p-1 hover:text-[#2bb35a] transition">→</button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}