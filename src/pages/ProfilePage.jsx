import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function ProfilePage() {
    const { customer, logout, updateProfile, isLoading } = useAuthStore();
    const navigate = useNavigate();

    // Стан для керування відкриттям/закриттям акордеонів
    const [accordions, setAccordions] = useState({
        main: true,
        personal: true,
        recipients: true, // Відкрито за замовчуванням для демонстрації
        contacts: true,   // Відкрито за замовчуванням для демонстрації
        address: true,    // Відкрито за замовчуванням для демонстрації
        hobbies: true,
    });

    const toggleAcc = (section) => {
        setAccordions((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    // Стан для редагування особистих даних
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: customer?.firstName || "",
        lastName: customer?.lastName || "",
        phoneNumber: customer?.phoneNumber || ""
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                firstName: customer.firstName || "",
                lastName: customer.lastName || "",
                phoneNumber: customer.phoneNumber || ""
            });
        }
    }, [customer]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        const success = await updateProfile(formData);
        if (success) {
            setIsEditing(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    // Стан для чекбоксів (Хобі)
    const [hobbies, setHobbies] = useState({
        "Кібер спорт": false,
        "Рибальство": false,
        "Полювання": false,
        "Садівництво": false,
        "Фітнес": true,
        "Йога": false,
        "Біг": false,
        "Велосипед": false,
        "Hand made": false,
    });

    const handleHobbyChange = (hobby) => {
        setHobbies((prev) => ({ ...prev, [hobby]: !prev[hobby] }));
    };

    // Дані для бокового меню з лінійними SVG іконками
    const navItems = [
        { name: "Профіль і ім'я", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>, isActive: false },
        { name: "Бонусний рахунок",path: "/bonus", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: true },

        // ВИПРАВЛЕНО: Додано іконку та перевірено наявність path
        {
            name: "Замовлення",
            path: "/orders", // Це у вас вже є, і воно правильне!
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
            isActive: false
        },
        {
            name: "Листування",
            path: "/messages", // Це у вас вже є, і воно правильне!
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
            isActive: false
        },
        {
            name: "Пропозиції",
            path: "/offers", // Це у вас вже є, і воно правильне!
            icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
            isActive: false
        },

        { name: "Кошик", path: "/cart", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" /></svg>, isActive: false },
        { name: "Списки бажань",  path: "/wishlist",icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>, isActive: false },
        { name: "Порівняння", path: "/compare", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>, isActive: false },
        { name: "Сервіс",path: "/service", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>, isActive: false },
        { name: "Переглянуті товари",path: "/viewed",  icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: false },
        { name: "Участь в акціях", path: "/promotions",icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>, isActive: false },
        { name: "Відгуки",path: "/reviews", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>, isActive: true },
        { name: "Розміри", path: "/sizes", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" /></svg>, isActive: false },
        { name: "Посилки",path: "/parcels", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: false },
        { name: "Гаманець", path: "/wallet",icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>, isActive: false },
        { name: "Підписки",  path: "/subscriptions", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, isActive: false },
    ];

    if (!customer) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#f8f9fa]">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Ви не авторизовані</h2>
                <button
                    onClick={() => navigate("/login")}
                    className="bg-[#42b44d] text-white px-6 py-2 rounded-xl text-[14px] font-semibold hover:bg-[#39a343] transition"
                >
                    Перейти до входу
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-10">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">

                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    {/* Картка користувача */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#42b44d] rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {customer.firstName ? customer.firstName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">
                                Привіт, {customer.firstName || 'Admin'}
                            </p>
                            <p className="text-[12px] text-gray-400 truncate">
                                {customer.email || 'admin@example.com'}
                            </p>
                        </div>
                    </div>

                    {/* Навігація */}
                    <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm py-2">
                        <ul className="flex flex-col">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        to={item.path || "#"}
                                        className={`flex items-center justify-between px-5 py-3 transition-colors ${item.isActive
                                            ? "bg-[#eafbef] text-[#42b44d] border-l-4 border-[#42b44d]"
                                            : "text-gray-600 hover:bg-gray-50 border-l-4 border-transparent"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={`${item.isActive ? 'text-[#42b44d]' : 'text-gray-400'}`}>
                                                {item.icon}
                                            </span>
                                            <span className={`text-[14px] ${item.isActive ? 'font-semibold text-[#42b44d]' : 'font-medium text-gray-600'}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        <svg className={`w-3.5 h-3.5 ${item.isActive ? 'text-[#42b44d]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7-7" />
                                        </svg>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </aside>

                {/* ====== ГОЛОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0 w-full">
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6">Особисті дані</h1>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                        {/* Головний акордеон "Мій акаунт Froggy" */}
                        <button
                            onClick={() => toggleAcc("main")}
                            className="w-full flex items-center justify-between outline-none"
                        >
                            <h2 className="text-[16px] font-bold text-gray-900">Мій акаунт Froggy</h2>
                            <svg className={`w-5 h-5 text-gray-400 transition-transform ${accordions.main ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {accordions.main && (
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <p className="text-[13px] text-gray-500 mb-6">
                                    {customer.lastName || "User"} {customer.firstName || "Admin"} • {customer.phoneNumber || "Телефон не вказано"}
                                </p>

                                {/* Внутрішні акордеони */}
                                <div className="space-y-4">

                                    {/* 1. Особисті дані */}
                                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                                        <button onClick={() => toggleAcc("personal")} className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 transition">
                                            <span className="text-[14px] font-semibold text-gray-800">Особисті дані</span>
                                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${accordions.personal ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        {accordions.personal && (
                                            isEditing ? (
                                                <div className="p-5 bg-white border-t border-gray-100">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
                                                        <div>
                                                            <label className="block text-[12px] text-gray-400 mb-1.5">Ім'я</label>
                                                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d]" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-[12px] text-gray-400 mb-1.5">Прізвище</label>
                                                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d]" />
                                                        </div>
                                                        <div>
                                                            <label className="block text-[12px] text-gray-400 mb-1.5">Телефон</label>
                                                            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d]" />
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-3 mt-6">
                                                        <button onClick={handleSave} disabled={isLoading} className="bg-[#42b44d] text-white px-6 py-2 rounded-lg text-[13px] font-semibold hover:bg-[#39a343] transition disabled:opacity-50">
                                                            {isLoading ? "Збереження..." : "Зберегти"}
                                                        </button>
                                                        <button onClick={() => setIsEditing(false)} className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg text-[13px] font-semibold hover:bg-gray-200 transition">
                                                            Скасувати
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="p-5 bg-white border-t border-gray-100">
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                                        <div>
                                                            <p className="text-[11px] text-gray-400 mb-1">Ім'я</p>
                                                            <p className="text-[14px] font-medium text-gray-900">{customer.firstName || "Admin"}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] text-gray-400 mb-1">Прізвище</p>
                                                            <p className="text-[14px] font-medium text-gray-900">{customer.lastName || "User"}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] text-gray-400 mb-1">Телефон</p>
                                                            <p className="text-[14px] font-medium text-gray-900">{customer.phoneNumber || "—"}</p>
                                                        </div>
                                                    </div>
                                                    <button onClick={() => setIsEditing(true)} className="border border-[#42b44d] text-[#42b44d] px-6 py-2 rounded-lg text-[13px] font-semibold hover:bg-[#eafbef] transition inline-block">
                                                        Редагувати
                                                    </button>
                                                </div>
                                            )
                                        )}
                                    </div>

                                    {/* 2. Мої отримувачі замовлень */}
                                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                                        <button onClick={() => toggleAcc("recipients")} className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 transition">
                                            <span className="text-[14px] font-semibold text-gray-800">Мої отримувачі замовлень</span>
                                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${accordions.recipients ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                        </button>
                                        {accordions.recipients && (
                                            <div className="p-5 bg-white border-t border-gray-100">
                                                <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-between mb-4">
                                                    <div>
                                                        <p className="text-[14px] font-semibold text-gray-800 mb-1">Отримувач 1</p>
                                                        <p className="text-[13px] text-gray-500">+380 (00) 000-00-00</p>
                                                    </div>
                                                    <button className="text-gray-400 hover:text-[#42b44d] transition">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                    </button>
                                                </div>
                                                <button className="text-[#42b44d] text-[14px] font-medium flex items-center gap-2 hover:underline">
                                                    <span className="text-xl leading-none">+</span> Додати отримувача
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* 3. Контакти */}
                                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                                        <button onClick={() => toggleAcc("contacts")} className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 transition">
                                            <span className="text-[14px] font-semibold text-gray-800">Контакти</span>
                                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${accordions.contacts ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                        </button>
                                        {accordions.contacts && (
                                            <div className="p-5 bg-white border-t border-gray-100 flex items-center justify-between">
                                                <div>
                                                    <p className="text-[12px] text-gray-400 mb-1">Email</p>
                                                    <p className="text-[14px] text-gray-800 font-medium">
                                                        {customer.email || 'test124@gmail.com'} <span className="text-gray-400 font-normal">(основний)</span>
                                                    </p>
                                                </div>
                                                <button className="text-gray-400 hover:text-[#42b44d] transition">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* 4. Адреса доставки */}
                                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                                        <button onClick={() => toggleAcc("address")} className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 transition">
                                            <span className="text-[14px] font-semibold text-gray-800">Адреса доставки</span>
                                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${accordions.address ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                        </button>
                                        {accordions.address && (
                                            <div className="p-5 bg-white border-t border-gray-100">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-[12px] text-gray-400 mb-1.5">Місто</label>
                                                        <input type="text" placeholder="Полтава" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d]" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[12px] text-gray-400 mb-1.5">Вулиця</label>
                                                        <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d]" />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* 5. Захоплення */}
                                    <div className="border border-gray-100 rounded-xl overflow-hidden">
                                        <button onClick={() => toggleAcc("hobbies")} className="w-full flex items-center justify-between px-5 py-4 bg-gray-50 hover:bg-gray-100 transition">
                                            <span className="text-[14px] font-semibold text-gray-800">Захоплення</span>
                                            <svg className={`w-4 h-4 text-gray-400 transition-transform ${accordions.hobbies ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        {accordions.hobbies && (
                                            <div className="p-5 bg-white border-t border-gray-100">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                                                    {Object.keys(hobbies).map((hobby) => (
                                                        <label key={hobby} className="flex items-center gap-3 cursor-pointer group">
                                                            <div className="relative flex items-center justify-center w-4 h-4">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={hobbies[hobby]}
                                                                    onChange={() => handleHobbyChange(hobby)}
                                                                    className="peer appearance-none w-4 h-4 border border-gray-300 rounded-sm focus:outline-none checked:bg-[#42b44d] checked:border-[#42b44d] transition-colors cursor-pointer"
                                                                />
                                                                <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                </svg>
                                                            </div>
                                                            <span className="text-[13px] text-gray-700 select-none group-hover:text-gray-900">{hobby}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                </div>
                            </div>
                        )}
                    </div>

                    {/* Зв'язані акаунти (Соцмережі) */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
                        <p className="text-[13px] text-gray-500 mb-4">
                            Зв'яжіть обліковий запис з обліковими записами соціальних мереж і заходьте на сайт, як користувач Google або Apple
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <span className="text-gray-700 font-medium text-[13px]">G Google</span>
                                <span className="text-gray-400 text-[12px] ml-1">Скасувати зв'язок</span>
                            </button>
                            <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <span className="text-gray-700 font-medium text-[13px]">🍎 Apple</span>
                                <span className="text-gray-400 text-[12px] ml-1">Скасувати зв'язок</span>
                            </button>
                            <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <span className="text-gray-700 font-medium text-[13px]">👤 Facebook</span>
                                <span className="text-gray-400 text-[12px] ml-1">Скасувати зв'язок</span>
                            </button>
                        </div>

                        <button onClick={handleLogout} className="text-[13px] font-medium text-red-500 hover:text-red-600 mt-6 block">
                            Вихід з акаунту
                        </button>
                    </div>

                </main>
            </div>
        </div>
    );
}