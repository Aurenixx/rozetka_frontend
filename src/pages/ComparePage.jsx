import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

// Дані навігації для бокового меню (тонкі іконки, як на попередніх сторінках)
const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></>, isActive: false },
    { name: "Листування", path: "/messages", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Кошик", path: "/cart", icon: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, isActive: true }, // Активний пункт
    { name: "Сервіс", path: "/service", icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, isActive: false },
];

const initialCompareProducts = [
    {
        id: 1,
        name: "Набір подушок Sleepingo Антиалергенне волокно 90x70 см 2 шт 6см стьобана",
        price: "459",
        reviewsCount: 1721,
        imageIcon: "🛏️",
        bgClass: "bg-[#eff2fc]", // Світло-синій як на фото
        attributes: {
            seller: "Froggy place",
            size: "50×70 см",
            quantity: "2 шт",
            filling: ["Поліфібра куль АНСО", "Протиалергенне волокно", "Силіконізоване волокно", "Силіконова куля Акрилові", "Холофайбер"],
            fillingComp: "Антиалергене 100% силіконізоване волокно (куліна)",
            type: "Гіпоалергенна\nЗручна",
            cover: "Мікрофібр, Мікросатин",
            height: "15 см",
            color: "Білий",
            weight: "1445 г",
            country: "Україна",
            warranty: "—",
            design: "Однотонна модель"
        }
    },
    {
        id: 2,
        name: "Набір подушок Sni Design SoftDreams Штучний пух 50x70 см 2 шт",
        price: "599",
        reviewsCount: 435,
        imageIcon: "🌿",
        bgClass: "bg-[#faf5fc]", // Світло-рожевий/фіолетовий як на фото
        attributes: {
            seller: "Froggy place",
            size: "50×70 см",
            quantity: "2 шт",
            filling: "Штучний лебединий пух",
            fillingComp: "Штучний пух (силіконізоване волокно)",
            type: "Гіпоалергенна\nЗручна",
            cover: "Мікрофібра",
            height: "10-15 см",
            color: "Білий",
            weight: "—",
            country: "Україна",
            warranty: "18 місяців",
            design: "Однотонна модель"
        }
    }
];

const attributeKeys = [
    { key: "seller", label: "Продавець" },
    { key: "size", label: "Розмір" },
    { key: "quantity", label: "Кількість" },
    { key: "filling", label: "Наповнювач" },
    { key: "fillingComp", label: "Склад наповнювача" },
    { key: "type", label: "Тип" },
    { key: "cover", label: "Матеріал чохла" },
    { key: "height", label: "Висота" },
    { key: "color", label: "Колір" },
    { key: "weight", label: "Вага" },
    { key: "country", label: "Країна-виробник товару" },
    { key: "warranty", label: "Гарантія" },
    { key: "design", label: "Дизайн і декор" }
];

// Дані для блоку "Останні переглянуті товари"
const recentlyViewed = [
    { id: 101, name: "Набір ковдр&подушок IDEA Anna Ціна 50x70 см...", price: "415", reviews: 7, icon: "🛏️", bg: "bg-[#eff2fc]" },
    { id: 102, name: "Наволочка чохол плавник IDEA Anna Ціна 50x70 см...", price: "172", reviews: 23, icon: "🧹", bg: "bg-[#e5fcf4]" },
    { id: 103, name: "Наматрацник IDEA Nordic 160x200x25 звичний на...", price: "869", reviews: 34, icon: "🛏️", bg: "bg-[#f5f6fa]" },
    { id: 104, name: "Приставний столик Tortilla Alfa (FK-9M998)...", price: "588", reviews: 0, icon: "🪑", bg: "bg-[#fdf9e7]" },
    { id: 105, name: "Столик для балкону Terrazo для тумби дерев'яний...", price: "1 178", reviews: 18, icon: "🌿", bg: "bg-[#effcf2]" },
];

export default function ComparePage() {
    const { customer } = useAuthStore(); // Отримуємо дані користувача зі стору
    
    const [products, setProducts] = useState(initialCompareProducts);
    const [showOnlyDiff, setShowOnlyDiff] = useState(false);

    const removeProduct = (idToRemove) => {
        if (window.confirm("Видалити товар з порівняння?")) {
            setProducts(products.filter(p => p.id !== idToRemove));
        }
    };

    const isAttributeDifferent = (key) => {
        if (products.length < 2) return false;
        const firstValue = JSON.stringify(products[0].attributes[key]);
        return products.some(p => JSON.stringify(p.attributes[key]) !== firstValue);
    };

    const renderAttributeValue = (value) => {
        if (Array.isArray(value)) {
            return (
                <ul className="text-left space-y-1">
                    {value.map((item, idx) => <li key={idx} className="leading-snug">{item}</li>)}
                </ul>
            );
        }
        if (typeof value === 'string' && value.includes('\n')) {
            return (
                <span>
                    {value.split('\n').map((line, idx) => (
                        <React.Fragment key={idx}>
                            {line}<br />
                        </React.Fragment>
                    ))}
                </span>
            );
        }
        return <span>{value}</span>;
    };

    return (
        <div className="bg-[#f8f9fa] min-h-screen pb-12 font-sans text-gray-800">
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
                    
                    {/* Заголовок і тогл */}
                    <div className="mb-6">
                        <h1 className="text-[22px] font-bold text-gray-900 mb-4">Порівняння</h1>
                        
                        <div className="flex items-center gap-3">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={showOnlyDiff} 
                                    onChange={(e) => setShowOnlyDiff(e.target.checked)} 
                                />
                                <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2bb35a]"></div>
                            </label>
                            <span className="text-[14px] text-gray-600">Тільки відмінності</span>
                        </div>
                    </div>

                    {/* ============ ТАБЛИЦЯ ПОРІВНЯННЯ ============ */}
                    {products.length > 0 ? (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-12">
                            <table className="w-full table-fixed border-collapse min-w-[700px]">
                                <colgroup>
                                    <col style={{ width: "200px" }} />
                                    {products.map(p => <col key={p.id} />)}
                                </colgroup>

                                <thead>
                                    <tr>
                                        <td className="p-4 bg-white"></td>
                                        {products.map((product, idx) => (
                                            <td key={product.id} className={`p-6 bg-white align-top ${idx !== 0 ? 'border-l border-gray-100' : ''}`}>
                                                <div className="relative flex flex-col items-center">
                                                    {/* Іконки "Видалити" і "Опції" (хрестик і три крапки) */}
                                                    <div className="absolute top-0 right-0 flex items-center gap-2 text-gray-300">
                                                        <button onClick={() => removeProduct(product.id)} className="hover:text-gray-500 transition">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                                        </button>
                                                        <button className="hover:text-gray-500 transition">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01" /></svg>
                                                        </button>
                                                    </div>

                                                    {/* Зображення товару (блок з кольором та емодзі) */}
                                                    <Link to={`/product/${product.id}`} className="mt-4 mb-5">
                                                        <div className={`w-[140px] h-[120px] ${product.bgClass} rounded-[20px] flex items-center justify-center text-6xl shadow-sm hover:scale-105 transition-transform`}>
                                                            {product.imageIcon}
                                                        </div>
                                                    </Link>

                                                    {/* Інформація про товар */}
                                                    <div className="w-full text-left">
                                                        <Link to={`/product/${product.id}`} className="text-[14px] text-gray-800 hover:text-[#2bb35a] leading-tight line-clamp-2 min-h-[40px] mb-2 transition-colors">
                                                            {product.name}
                                                        </Link>
                                                        <div className="flex items-center gap-1.5 mb-4">
                                                            <span className="text-[#facc15] text-[12px]">★★★★★</span>
                                                            <span className="text-[12px] text-gray-400">({product.reviewsCount})</span>
                                                        </div>
                                                        <div className="flex items-center justify-between w-full">
                                                            <span className="text-[20px] font-black text-gray-900">{product.price}₴</span>
                                                            <button className="bg-[#2bb35a] text-white w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#23994c] transition shadow-sm">
                                                                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {attributeKeys.map(attr => {
                                        const isDiff = isAttributeDifferent(attr.key);

                                        // Приховуємо рядок, якщо включено фільтр "Тільки відмінності", а характеристики однакові
                                        if (showOnlyDiff && !isDiff) return null;

                                        return (
                                            <tr key={attr.key} className={`border-t border-gray-100 ${isDiff ? 'bg-[#fffdf0]' : 'bg-white'}`}>
                                                {/* Назва характеристики */}
                                                <td className="text-[14px] text-gray-500 font-medium px-6 py-5 align-top">
                                                    {attr.label}
                                                </td>
                                                {/* Значення характеристик для кожного товару */}
                                                {products.map((product, idx) => (
                                                    <td key={`${product.id}-${attr.key}`}
                                                        className={`text-[13px] text-gray-700 text-center px-6 py-5 align-top ${idx !== 0 ? 'border-l border-gray-100' : ''}`}
                                                    >
                                                        {renderAttributeValue(product.attributes[attr.key])}
                                                    </td>
                                                ))}
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-500 mb-12">
                            Немає товарів для порівняння
                        </div>
                    )}

                    {/* ============ ОСТАННІ ПЕРЕГЛЯНУТІ ТОВАРИ ============ */}
                    <section className="relative">
                        <h2 className="text-[18px] font-bold text-gray-900 mb-4">Останні переглянуті товари</h2>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {recentlyViewed.map(item => (
                                <Link key={item.id} to={`/product/${item.id}`} className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-4 block hover:shadow-md hover:border-[#2bb35a] transition duration-200 group relative">
                                    
                                    {/* Іконки зверху картки */}
                                    <div className="flex justify-between items-start mb-3 text-gray-300 relative z-10">
                                        <button className="hover:text-red-400 transition" onClick={(e) => e.preventDefault()}>
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                            </svg>
                                        </button>
                                        <button className="hover:text-gray-500 transition" onClick={(e) => e.preventDefault()}>
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Зображення */}
                                    <div className={`h-[110px] ${item.bg} rounded-xl flex items-center justify-center mb-3 text-5xl group-hover:scale-[1.02] transition-transform`}>
                                        {item.icon}
                                    </div>

                                    {/* Інформація */}
                                    <p className="text-[13px] text-gray-800 leading-tight line-clamp-2 min-h-[36px] mb-1.5 group-hover:text-[#2bb35a] transition-colors">
                                        {item.name}
                                    </p>
                                    <div className="flex items-center gap-1 mb-3">
                                        <span className="text-[#facc15] text-[11px]">★★★★★</span>
                                        <span className="text-[11px] text-gray-400">({item.reviews})</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[16px] font-bold text-gray-900">{item.price} грн</span>
                                        <button className="bg-[#2bb35a] text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#23994c] transition" onClick={(e) => e.preventDefault()}>
                                            <svg className="w-[16px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                                            </svg>
                                        </button>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Кнопка-стрілочка вправо для "каруселі" */}
                        <button className="absolute right-0 top-1/2 translate-x-4 w-10 h-10 bg-white border border-gray-100 rounded-full shadow-md flex items-center justify-center text-gray-400 hover:text-[#2bb35a] transition z-10">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </section>

                </main>
            </div>
        </div>
    );
}