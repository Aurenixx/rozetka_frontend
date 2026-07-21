import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Мокові дані
const INITIAL_CONVERSATIONS = [
    { id: 'idealprice', seller: 'Ideal Price', date: '02.12.2025', orderNum: '788107157', messages: [] },
    { id: 'marioone', seller: 'MarioOne', date: '04.10.2024', orderNum: '784415531', messages: [] },
    { id: 'youfriend', seller: 'YouFriend', date: '03.02.2024', orderNum: '784415530', messages: [] },
    {
        id: 'venom_active', seller: 'Venom', date: '12.08.2023', orderNum: '758240163',
        messages: [
            { id: 1, from: 'system', time: '10:30', text: 'Вітаємо в службі підтримки Venom!' },
            { id: 2, from: 'them', time: '10:35', text: 'Ваше замовлення №758240163 підтверджено та готується до відправки.' }
        ]
    },
    { id: 'venom_old', seller: 'Venom', date: '02.12.2023', orderNum: '758068480', messages: [] },
    { id: 'printini', seller: 'PRINTINI', date: '02.12.2022', orderNum: '710559956', messages: [] }
];

export default function MessagePage() {
    const { customer } = useAuthStore();
    const navigate = useNavigate();

    const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
    const [activeConvId, setActiveConvId] = useState('venom_active');
    const [inputText, setInputText] = useState("");

    const chatScrollRef = useRef(null);
    const activeConv = conversations.find(c => c.id === activeConvId);

    useEffect(() => {
        if (chatScrollRef.current) {
            chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
        }
    }, [activeConvId, conversations]);

    const handleSendMessage = () => {
        if (!inputText.trim()) return;
        const now = new Date();
        const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

        const newMessage = { id: Date.now(), from: 'me', time, text: inputText.trim() };

        setConversations(prev => prev.map(conv =>
            conv.id === activeConvId ? { ...conv, messages: [...conv.messages, newMessage] } : conv
        ));
        setInputText("");
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSendMessage();
        }
    };

    // Дані для бокового меню (Листування тепер isActive: true)
    const navItems = [
        { name: "Профіль і ім'я", path: "/profile", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>, isActive: false },
        { name: "Бонусний рахунок", path: "/bonus", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: false },
        { name: "Замовлення", path: "/orders", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>, isActive: false },
        { name: "Листування", path: "/messages", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>, isActive: true },
        { name: "Пропозиції", path: "/offers", icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>, isActive: false },
        // ... за бажанням можете додати інші пункти, як у ProfilePage
    ];

    if (!customer) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#f8f9fa]">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Ви не авторизовані</h2>
                <button onClick={() => navigate("/login")} className="bg-[#42b44d] text-white px-6 py-2 rounded-xl text-[14px] font-semibold hover:bg-[#39a343] transition">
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
                    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#42b44d] rounded-full flex items-center justify-center text-white text-lg font-bold">
                            {customer.firstName ? customer.firstName.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">Привіт, {customer.firstName || 'Admin'}</p>
                            <p className="text-[12px] text-gray-400 truncate">{customer.email || 'admin@example.com'}</p>
                        </div>
                    </div>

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
                                            <span className={`${item.isActive ? 'text-[#42b44d]' : 'text-gray-400'}`}>{item.icon}</span>
                                            <span className={`text-[14px] ${item.isActive ? 'font-semibold text-[#42b44d]' : 'font-medium text-gray-600'}`}>{item.name}</span>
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

                {/* ====== ГОЛОВНИЙ КОНТЕНТ (Листування) ====== */}
                <main className="flex-1 flex flex-col gap-6 min-w-0 page-enter w-full">
                    {/* Банер Telegram */}
                    <div className="bg-[#f0f7ff] rounded-xl p-5 flex items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#2aabee] rounded-full flex items-center justify-center shrink-0">
                                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M21.6 3.6L2.9 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.5-1.2zM8.6 13.6l9-5.7c.4-.3.8-.1.5.2l-7.4 6.7-.3 3.1-1.5-4.3z" />
                                </svg>
                            </div>
                            <p className="text-[15px] text-gray-700">Отримуйте сповіщення про замовлення та спілкуйтесь з Froggyplace у нашому Telegram-боті</p>
                        </div>
                        <button className="bg-[#42b44d] text-white text-[14px] font-medium px-6 py-2.5 rounded-full hover:bg-[#39a343] transition shrink-0">
                            Підписатись
                        </button>
                    </div>

                    <h1 className="text-[22px] font-bold text-gray-900 mt-2">Листування з продавцями</h1>

                    {/* Блок месенджера */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex h-[650px]">
                        {/* Список діалогів */}
                        <div className="w-[320px] shrink-0 border-r border-gray-100 overflow-y-auto">
                            <div className="flex flex-col">
                                {conversations.map(conv => (
                                    <div
                                        key={conv.id}
                                        onClick={() => setActiveConvId(conv.id)}
                                        className={`px-6 py-4 border-b border-gray-50 transition cursor-pointer hover:bg-gray-50 ${conv.id === activeConvId ? 'bg-[#eefcf1]' : ''}`}
                                    >
                                        <p className={`text-[15px] font-bold ${conv.id === activeConvId ? 'text-[#42b44d]' : 'text-gray-900'}`}>{conv.seller}</p>
                                        <p className="text-[13px] text-gray-400 mt-1">{conv.date}</p>
                                        <p className="text-[13px] text-gray-500 mt-0.5">Замовлення №{conv.orderNum}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Вікно чату */}
                        <div className="flex-1 flex flex-col min-w-0 bg-white">
                            <div className="h-[65px] shrink-0 border-b border-gray-100 px-8 flex items-center justify-between">
                                <p className="text-[15px] text-gray-800">
                                    Продавець: <span className="font-bold">{activeConv?.seller}</span>
                                </p>
                                <Link to="#" className="text-[14px] text-[#42b44d] hover:underline">
                                    Сторінка продавця
                                </Link>
                            </div>

                            <div ref={chatScrollRef} className="flex-1 overflow-y-auto px-8 py-6 space-y-5" style={{ scrollbarGutter: 'stable' }}>
                                {activeConv?.messages.map((msg) => {
                                    if (msg.from === 'me') {
                                        return (
                                            <div key={msg.id} className="flex justify-end">
                                                <div className="bg-[#42b44d] text-white text-[14px] rounded-xl rounded-tr-sm px-5 py-3.5 max-w-[70%] whitespace-pre-line leading-relaxed shadow-sm">
                                                    {msg.text}
                                                    <div className="text-[11px] text-white/80 mt-2 text-right">{msg.time}</div>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return (
                                        <div key={msg.id} className="flex justify-start">
                                            <div className="bg-[#f2f3f5] text-[#333333] text-[14px] rounded-xl px-6 py-4 max-w-[70%] whitespace-pre-line leading-relaxed">
                                                {msg.text}
                                                <div className="text-[12px] text-gray-400 mt-2 text-right">{msg.time}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="border-t border-gray-100 px-6 py-4 flex items-center gap-4 shrink-0 bg-white">
                                <button className="text-gray-400 hover:text-gray-600 transition p-1 shrink-0">
                                    <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                                </button>
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Напишіть ваше повідомлення"
                                    className="flex-1 bg-[#f8f9fa] border border-gray-100 rounded-full px-5 py-3 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] focus:bg-white transition"
                                />
                                <button onClick={handleSendMessage} className="text-[#42b44d] hover:text-[#39a343] transition p-1 shrink-0 ml-1">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}