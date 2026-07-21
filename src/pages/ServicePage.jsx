import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore"; // Додали імпорт стору

// Дані навігації для бокового меню
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Кошик", path: "/cart", icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: true },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

export default function ServicePage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

    const handleOpenCreateModal = () => setIsCreateModalOpen(true);
    const handleCloseCreateModal = () => setIsCreateModalOpen(false);

    const handleSubmitRequest = () => {
        setIsCreateModalOpen(false);
        setIsSuccessModalOpen(true);
    };

    const handleCloseSuccessModal = () => setIsSuccessModalOpen(false);

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
                
                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    {/* Картка користувача */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#42b44d] rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {/* Додано знак питання перед firstName, щоб уникнути помилки, якщо customer пустий */}
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">
                                Привіт, {customer?.firstName || 'Admin'}
                            </p>
                            <p className="text-[12px] text-gray-400 truncate">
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
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6">Сервіс та повернення</h1>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-16 flex flex-col items-center text-center">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-10">Список заявок пустий</h2>

                        {/* Frog illustration */}
                        <div className="mb-10">
                            <svg viewBox="0 0 240 210" className="w-64 h-auto" xmlns="http://www.w3.org/2000/svg">
                                <rect x="18" y="152" width="174" height="10" rx="5" fill="#b0b8c8" />
                                <rect x="22" y="118" width="166" height="36" rx="6" fill="#c8d0de" />
                                <rect x="32" y="124" width="146" height="24" rx="4" fill="#dde4f0" />
                                <rect x="86" y="132" width="38" height="12" rx="3" fill="#c0c8d8" />
                                <rect x="34" y="126" width="144" height="3" rx="1.5" fill="#c0c8d8" opacity=".6" />
                                <rect x="34" y="131" width="144" height="3" rx="1.5" fill="#c0c8d8" opacity=".4" />

                                <rect x="28" y="52" width="154" height="70" rx="8" fill="#c8d0de" />
                                <rect x="33" y="57" width="144" height="60" rx="6" fill="#1e2236" />
                                <rect x="36" y="60" width="138" height="54" rx="4" fill="#252a42" />

                                <circle cx="105" cy="87" r="16" fill="#2bb35a" />
                                <text x="105" y="83" textAnchor="middle" fontSize="7" fill="white" fontFamily="Arial" fontWeight="bold" opacity=".7">FP</text>

                                <circle cx="101" cy="89" r="5" fill="#3dbf6e" />
                                <circle cx="109" cy="89" r="5" fill="#3dbf6e" />
                                <circle cx="101" cy="89" r="3" fill="white" />
                                <circle cx="109" cy="89" r="3" fill="white" />
                                <circle cx="102" cy="89" r="1.8" fill="#111" />
                                <circle cx="110" cy="89" r="1.8" fill="#111" />
                                <circle cx="103" cy="88" r=".7" fill="white" />
                                <circle cx="111" cy="88" r=".7" fill="white" />
                                <path d="M99 93 Q105 97 111 93" stroke="#2a9950" strokeWidth="1.2" fill="none" strokeLinecap="round" />

                                <ellipse cx="105" cy="98" rx="48" ry="40" fill="#4dc97a" />
                                <ellipse cx="105" cy="105" rx="30" ry="24" fill="#a0f0bc" />

                                <path d="M62 112 Q68 145 105 148 Q142 145 148 112 Q130 126 105 126 Q80 126 62 112Z" fill="#7c3aed" />
                                <path d="M65 115 Q50 120 32 128 Q28 132 30 136 Q32 140 38 138 Q54 130 68 124Z" fill="#7c3aed" />
                                <path d="M145 115 Q160 120 178 128 Q182 132 180 136 Q178 140 172 138 Q156 130 142 124Z" fill="#7c3aed" />
                                <ellipse cx="29" cy="138" rx="9" ry="7" fill="#4dc97a" />
                                <ellipse cx="181" cy="138" rx="9" ry="7" fill="#4dc97a" />
                                <path d="M105 126 L105 148" stroke="#6d28d9" strokeWidth="1.5" strokeLinecap="round" />
                                <path d="M86 136 Q86 148 105 148 Q124 148 124 136" stroke="#6d28d9" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                                <circle cx="105" cy="131" r="7" fill="#2bb35a" />
                                <text x="105" y="134" textAnchor="middle" fontSize="5" fill="white" fontFamily="Arial" fontWeight="bold">fp</text>

                                <circle cx="82" cy="76" rx="17" ry="16" fill="#4dc97a" />
                                <circle cx="128" cy="76" rx="17" ry="16" fill="#4dc97a" />
                                <circle cx="82" cy="76" r="12" fill="white" />
                                <circle cx="128" cy="76" r="12" fill="white" />
                                <circle cx="84" cy="77" r="8" fill="#1a1a2e" />
                                <circle cx="130" cy="77" r="8" fill="#1a1a2e" />
                                <circle cx="87" cy="74" r="3" fill="white" />
                                <circle cx="133" cy="74" r="3" fill="white" />
                                <circle cx="82" cy="81" r="1.5" fill="white" opacity=".5" />
                                <circle cx="128" cy="81" r="1.5" fill="white" opacity=".5" />

                                <ellipse cx="105" cy="95" rx="14" ry="9" fill="#3dbf6e" />
                                <ellipse cx="100" cy="93" rx="2.5" ry="2" fill="#2a9950" />
                                <ellipse cx="110" cy="93" rx="2.5" ry="2" fill="#2a9950" />
                                <path d="M95 99 Q105 107 115 99" stroke="#2a9950" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                                <path d="M100 100 Q102 105 104 100" fill="white" stroke="white" strokeWidth=".5" />
                                <path d="M106 100 Q108 105 110 100" fill="white" stroke="white" strokeWidth=".5" />

                                <ellipse cx="55" cy="138" rx="12" ry="8" fill="#4dc97a" />
                                <ellipse cx="155" cy="138" rx="12" ry="8" fill="#4dc97a" />
                                <ellipse cx="46" cy="135" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="50" cy="132" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="56" cy="131" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="62" cy="133" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="164" cy="135" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="160" cy="132" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="154" cy="131" rx="4" ry="3" fill="#4dc97a" />
                                <ellipse cx="148" cy="133" rx="4" ry="3" fill="#4dc97a" />
                            </svg>
                        </div>

                        <p className="text-[15px] text-gray-500 mb-8 max-w-md leading-relaxed">
                            Ви ще не створювали заявки на повернення чи гарантійне обслуговування
                        </p>

                        <button
                            onClick={handleOpenCreateModal}
                            className="bg-[#2bb35a] text-white px-8 py-3 rounded-[12px] text-[15px] font-medium hover:bg-[#23994c] transition shadow-sm"
                        >
                            Створити заявку
                        </button>
                    </div>
                </main>
            </div>

            {/* ============ CREATE REQUEST MODAL ============ */}
            {isCreateModalOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 transition-opacity"
                    onClick={handleCloseCreateModal}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-[480px] shadow-2xl overflow-hidden animate-[fadeSlideIn_0.3s_ease_both]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                            <h2 className="text-[16px] font-bold text-gray-900">Створити заявку</h2>
                            <button onClick={handleCloseCreateModal} className="text-gray-400 hover:text-gray-700 transition">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="px-6 py-6 space-y-4">
                            <div>
                                <label className="text-[13px] font-medium text-gray-600 mb-1.5 block">Тип заявки</label>
                                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 focus:outline-none focus:border-[#2bb35a] transition">
                                    <option>Повернення товару</option>
                                    <option>Гарантійне обслуговування</option>
                                    <option>Обмін товару</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[13px] font-medium text-gray-600 mb-1.5 block">Замовлення</label>
                                <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 focus:outline-none focus:border-[#2bb35a] transition">
                                    <option>Оберіть замовлення...</option>
                                    <option>#FP-2024-8842 — Подушка Wave</option>
                                    <option>#FP-2024-7721 — Ковдра IDEA</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-[13px] font-medium text-gray-600 mb-1.5 block">Причина</label>
                                <textarea
                                    rows="3"
                                    placeholder="Опишіть причину заявки..."
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 focus:outline-none focus:border-[#2bb35a] transition resize-none"
                                />
                            </div>
                            <div>
                                <label className="text-[13px] font-medium text-gray-600 mb-1.5 block">Фото (необов'язково)</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-xl px-4 py-8 text-center hover:border-[#2bb35a] transition cursor-pointer bg-gray-50">
                                    <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-[13px] text-gray-500">Натисніть або перетягніть фото</p>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 pb-6 flex gap-3">
                            <button
                                onClick={handleCloseCreateModal}
                                className="flex-1 border border-gray-200 text-gray-700 py-3 rounded-xl text-[14px] font-medium hover:border-gray-300 hover:bg-gray-50 transition"
                            >
                                Скасувати
                            </button>
                            <button
                                onClick={handleSubmitRequest}
                                className="flex-1 bg-[#2bb35a] text-white py-3 rounded-xl text-[14px] font-medium hover:bg-[#23994c] transition shadow-sm"
                            >
                                Надіслати заявку
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ============ SUCCESS MODAL ============ */}
            {isSuccessModalOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 transition-opacity"
                    onClick={handleCloseSuccessModal}
                >
                    <div
                        className="bg-white rounded-2xl w-full max-w-[380px] shadow-2xl p-8 text-center animate-[fadeSlideIn_0.3s_ease_both]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="text-5xl mb-4">✅</div>
                        <h2 className="text-[18px] font-bold text-gray-900 mb-2">Заявку надіслано!</h2>
                        <p className="text-[14px] text-gray-500 mb-8 leading-relaxed">
                            Ми розглянемо вашу заявку протягом 1–3 робочих днів
                        </p>
                        <button
                            onClick={handleCloseSuccessModal}
                            className="w-full bg-[#2bb35a] text-white py-3 rounded-xl text-[15px] font-medium hover:bg-[#23994c] transition shadow-sm"
                        >
                            Зрозуміло
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}