import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";
import useReviewStore from "../stores/reviewStore";

// Компонент іконки зірки (заповненої)
const StarIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
);

// Компонент порожньої зірки
const StarOutlineIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
);

// Дані навігації для бокового меню
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Кошик", isCart: true, icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0l2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: true },
];

export default function ReviewsPage() {
    const { customer } = useAuthStore();
    const { myReviews, fetchMyReviews, isLoading } = useReviewStore();

    const [subtab, setSubtab] = useState("products");
    const [filter, setFilter] = useState("pending");
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        fetchMyReviews();
    }, [fetchMyReviews]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setIsCartOpen(false);
        };
        if (isCartOpen) {
            window.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isCartOpen]);

    const pendingReviews = [
        { id: 1, icon: "🛏️", bg: "bg-pink-50", title: "Підковдра Бязь Pink Mood 155х215 см Рожевий" },
        { id: 2, icon: "🛌", bg: "bg-indigo-50", title: "Комплект постільної білизни Dreams At Home бязь Двоспальний графітовий-Жовтий" },
        { id: 3, icon: "🗄️", bg: "bg-amber-50", title: "Універсальний комплект кухонних поличок на стільницю Ruhhy 2 шт 33.5 x 19.5 x 16.5 см (25661)" },
        { id: 4, icon: "🩺", bg: "bg-rose-50", title: "Подушка для вагітних та відпочинку MirSon №5034 Color Line 17-0635 Кіт Сіра U-подібна 140x75x20 см (2200010969955)" },
        { id: 5, icon: "🖱️", bg: "bg-gray-100", title: "Безшумна Бездротова (2.4G, Bluetooth) HXSJ T90 Чорна Ігрова Мишка з підсвічуванням та акумулятором" },
        { id: 6, icon: "🛋️", bg: "bg-orange-50", title: "Крісло Мішок Груша Оксфорд Великий Студія Комфорту Коричневий з внутрішнім чохлом" }
    ];

    const currentUserName = customer?.firstName || "Admin";

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
            <style>{`
                @keyframes fadeSlideIn {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .page-enter { animation: fadeSlideIn 0.38s ease both; }
                @keyframes sadWobble {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-2deg); }
                    75% { transform: rotate(2deg); }
                }
                .animate-sad { animation: sadWobble 0.8s ease-in-out infinite; }
            `}</style>

            <div className="max-w-[1320px] mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start page-enter">

                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
                    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#2bb35a] rounded-full flex items-center justify-center text-white text-lg font-bold shrink-0">
                            {currentUserName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[14px] font-bold text-gray-900 truncate">
                                Привіт, {currentUserName}
                            </p>
                            <p className="text-[13px] text-gray-500 truncate">
                                {customer?.email || 'admin@example.com'}
                            </p>
                        </div>
                    </div>

                    <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm py-2 overflow-hidden">
                        <ul className="flex flex-col">
                            {navItems.map((item, index) => {
                                const linkClass = `flex items-center justify-between px-5 py-[13px] transition-colors w-full text-left ${item.isActive ? "bg-[#eafbef] text-[#2bb35a]" : "text-gray-600 hover:bg-gray-50"
                                    }`;

                                const innerContent = (
                                    <>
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
                                    </>
                                );

                                if (item.isCart) {
                                    return (
                                        <li key={index}>
                                            <button onClick={() => setIsCartOpen(true)} className={linkClass}>
                                                {innerContent}
                                            </button>
                                        </li>
                                    );
                                }

                                return (
                                    <li key={index}>
                                        <Link to={item.path || "#"} className={linkClass}>
                                            {innerContent}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </aside>

                {/* ====== ОСНОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0 w-full flex flex-col">
                    <h1 className="text-[22px] font-bold text-gray-900 mb-6 mt-1">Відгуки</h1>

                    <div className="bg-[#fbe98f] rounded-2xl px-6 py-4 flex items-center gap-4 mb-5 select-none">
                        <span className="text-4xl shrink-0">📦</span>
                        <div>
                            <p className="text-[15px] font-bold text-[#3a2f00]">Поділіться своїм відгуком та допоможіть іншим!</p>
                            <p className="text-[12px] text-[#5c4d10] mt-0.5">Залиште свій відгук про товар, щоб допомогти іншим користувачам зробити правильний вибір</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3 select-none">
                        <div className="flex items-center gap-6 text-[14px] text-gray-500 font-medium">
                            <button
                                onClick={() => setSubtab("products")}
                                className={`relative pb-2 transition-colors ${subtab === "products" ? "text-[#1f7a33] font-bold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#2bb35a] after:rounded-2xl" : "hover:text-gray-800"}`}
                            >
                                Про товари
                            </button>
                            <button
                                onClick={() => setSubtab("seller")}
                                className={`relative pb-2 transition-colors ${subtab === "seller" ? "text-[#1f7a33] font-bold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-[#2bb35a] after:rounded-2xl" : "hover:text-gray-800"}`}
                            >
                                Про продавця
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setFilter("pending")}
                                className={`text-[13px] font-semibold px-5 py-2 rounded-xl shadow-sm transition-all ${filter === "pending" ? "bg-[#2bb35a] text-white hover:bg-[#23994c]" : "bg-white border border-gray-200 text-gray-600 hover:border-[#2bb35a] hover:text-[#2bb35a]"}`}
                            >
                                Чекають відгуків
                            </button>
                            <button
                                onClick={() => setFilter("mine")}
                                className={`text-[13px] font-semibold px-5 py-2 rounded-xl shadow-sm transition-all ${filter === "mine" ? "bg-[#2bb35a] text-white hover:bg-[#23994c]" : "bg-white border border-gray-200 text-gray-600 hover:border-[#2bb35a] hover:text-[#2bb35a]"}`}
                            >
                                Мої відгуки
                            </button>
                        </div>
                    </div>

                    {/* СПИСОК: Чекають відгуків */}
                    {filter === "pending" && (
                        <div className="flex flex-col gap-3">
                            {pendingReviews.map((item) => (
                                <div key={item.id} className="bg-white border border-gray-100 rounded-2xl px-4 py-3 flex items-center gap-4 shadow-sm hover:shadow-[0_6px_18px_rgba(0,0,0,0.06)] hover:-translate-y-[1px] transition-all duration-200">
                                    <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center text-2xl shrink-0 select-none`}>
                                        {item.icon}
                                    </div>
                                    <p className="flex-1 text-[13px] text-gray-700 leading-snug">{item.title}</p>
                                    <button className="border border-[#2bb35a] text-[#1f7a33] text-[13px] font-semibold px-5 py-2 rounded-xl hover:bg-[#eafbef] transition shrink-0">
                                        Залишити відгук
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* СПИСОК: Мої відгуки */}
                    {filter === "mine" && (
                        isLoading ? (
                            <div className="py-12 text-center text-gray-500 text-[14px]">Завантаження відгуків...</div>
                        ) : myReviews.length > 0 ? (
                            <div className="flex flex-col gap-4 mt-2">
                                {myReviews.map((review) => (
                                    <div key={review.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm transition-all hover:shadow-md">
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <div className="flex gap-0.5 text-[#ffc107] mb-1.5">
                                                    {[...Array(5)].map((_, i) => (
                                                        i < review.rating ? <StarIcon key={i} className="w-4 h-4" /> : <StarOutlineIcon key={i} className="w-4 h-4 text-gray-300" />
                                                    ))}
                                                </div>
                                                <p className="text-[13px] font-bold text-gray-800">Відгук на товар #{review.productId || review.product}</p>
                                            </div>
                                            <span className="text-[12px] text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg">Опубліковано</span>
                                        </div>
                                        <p className="text-[14px] text-gray-700 leading-relaxed bg-[#f9fafb] p-4 rounded-xl border border-gray-50">
                                            {review.comment}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white border border-gray-50 rounded-2xl flex flex-col items-center justify-center text-center py-16 px-4 shadow-sm mt-2">
                                <span className="text-5xl mb-4 block select-none">🐸</span>
                                <h2 className="text-[16px] font-bold text-gray-800 mb-1">Ви ще не залишали відгуків</h2>
                                <p className="text-[13px] text-gray-400 max-w-xs mx-auto">Залиште перший відгук про товар — він з'явиться тут.</p>
                            </div>
                        )
                    )}

                    {/* Пагінація та Показати ще */}
                    {(filter === "pending" || (filter === "mine" && myReviews.length > 0)) && (
                        <>
                            <div className="w-full flex justify-center py-6">
                                <button className="bg-white border border-gray-200 text-gray-600 hover:border-[#2bb35a] hover:text-[#2bb35a] px-8 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
                                    Показати ще
                                </button>
                            </div>
                            <div className="flex items-center justify-center gap-2 pb-6 select-none">
                                <button className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-400 hover:border-[#2bb35a] hover:text-[#2bb35a] transition flex items-center justify-center">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button className="w-8 h-8 rounded-lg bg-[#2bb35a] text-white text-[13px] font-bold shadow-sm">1</button>
                                <button className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-[#2bb35a] hover:text-[#2bb35a] transition text-[13px]">2</button>
                                <button className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-[#2bb35a] hover:text-[#2bb35a] transition text-[13px]">3</button>
                                <button className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-400 hover:border-[#2bb35a] hover:text-[#2bb35a] transition flex items-center justify-center">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    )}
                </main>

            </div>

            {/* ====== МОДАЛЬНЕ ВІКНО КОШИКА ====== */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center transition-all duration-300 ${isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                onClick={(e) => e.target === e.currentTarget && setIsCartOpen(false)}
            >
                <div className={`bg-[#f0edf7] w-full max-w-[720px] rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 mx-4 ${isCartOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                    }`}>
                    <div className="bg-[#f5efff] h-[48px] px-6 flex items-center justify-between border-b border-purple-100 select-none">
                        <span className="text-[#1a1a1a] font-bold text-base">Кошик</span>
                        <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-700 transition text-lg p-1">✕</button>
                    </div>

                    <div className="bg-white p-8 flex flex-col items-center text-center">
                        <h2 className="text-[#1a1a1a] font-extrabold text-xl sm:text-2xl tracking-wide mb-6 select-none">
                            Упсс... Твій кошик порожній!
                        </h2>

                        <div className="w-36 h-36 relative mb-6 animate-sad select-none">
                            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                                <path d="M30 65 C30 50, 70 50, 70 65 L68 90 L32 90 Z" fill="#5c239b" stroke="#1c1231" strokeWidth="2" />
                                <path d="M25 50 C20 32, 40 22, 50 35 C60 22, 80 32, 75 50 C75 62, 25 62, 25 50 Z" fill="#38b154" stroke="#1c1231" strokeWidth="2" />
                                <g transform="translate(14, 66) scale(0.65)">
                                    <path d="M5 5 L25 5 L20 25 L10 25 Z" fill="none" stroke="#1c1231" strokeWidth="2.2" />
                                    <path d="M5 5 Q 15 -5 25 5" fill="none" stroke="#1c1231" strokeWidth="2" />
                                    <path d="M5 12 L23 12 M10 5 L8 25 M15 5 L15 25 M20 5 L17 25" stroke="#1c1231" strokeWidth="1" />
                                </g>
                                <circle cx="37" cy="38" r="5" fill="white" stroke="#1c1231" strokeWidth="1.5" />
                                <circle cx="63" cy="38" r="5" fill="white" stroke="#1c1231" strokeWidth="1.5" />
                                <path d="M37 43 Q 35 56 33 59" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                                <path d="M63 43 Q 65 56 67 59" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                                <path d="M32 55 Q 37 43 41 49" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                                <path d="M68 55 Q 63 43 59 49" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                            </svg>
                        </div>

                        <div className="text-gray-800 text-xs sm:text-sm font-medium max-w-[520px] space-y-1 mb-8 leading-relaxed select-none">
                            <p>Наша Жабка обшукала все латаття, але нічого тут не знайшла.</p>
                            <p className="text-gray-700">Твоє ідеальне замовлення чекає в каталозі.</p>
                        </div>

                        <Link
                            to="/search"
                            onClick={() => setIsCartOpen(false)}
                            className="bg-[#2bb35a] text-white font-semibold text-sm px-10 py-2.5 rounded-lg hover:bg-[#23994c] transition shadow-md active:scale-95 duration-150"
                        >
                            Каталог товарів
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
}