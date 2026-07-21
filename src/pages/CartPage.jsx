// src/pages/CartPage.jsx
import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../stores/cartStore";

export default function CartPage() {
    const { cartItems, removeFromCart } = useCartStore();
    const navigate = useNavigate(); // Додаємо для кнопки закриття

    // Обчислюємо загальну суму всіх товарів у кошику
    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    // Розрахунок бонусних монет
    const bonusCoins = Math.max(1, Math.round(totalPrice / 75));

    // Функція для форматування чисел
    const formatPrice = (price) => {
        return price.toLocaleString("uk-UA");
    };

    return (
        /* ===== ФОН МОДАЛЬНОГО ВІКНА ===== */
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4 page-enter">

            {/* ===== КОНТЕЙНЕР МОДАЛКИ ===== */}
            <div className="bg-white w-full max-w-3xl rounded-[20px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* Шапка модалки (світло-фіолетова) */}
                <div className="bg-[#f8f5ff] px-6 py-4 flex items-center justify-between shrink-0">
                    <h2 className="text-[16px] font-bold text-gray-900">Кошик</h2>
                    <button
                        onClick={() => navigate(-1)} // Повертає на попередню сторінку при закритті
                        className="text-gray-400 hover:text-gray-600 transition p-1"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Тіло модалки зі скролом */}
                <div className="overflow-y-auto p-6 sm:p-10">
                    {cartItems.length === 0 ? (
                        /* ===== ПОРОЖНІЙ КОШИК ===== */
                        <div className="flex flex-col items-center text-center pb-4">
                            <h2 className="text-[#1a1a1a] font-extrabold text-[22px] tracking-wide mb-8 select-none">
                                Упсс... Твій кошик порожній!
                            </h2>

                            <div className="w-32 h-32 relative mb-8 animate-sad select-none">
                                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
                                    <path
                                        d="M30 65 C30 50, 70 50, 70 65 L68 90 L32 90 Z"
                                        fill="#5c239b"
                                        stroke="#1c1231"
                                        strokeWidth="2"
                                    />
                                    <path
                                        d="M25 50 C20 32, 40 22, 50 35 C60 22, 80 32, 75 50 C75 62, 25 62, 25 50 Z"
                                        fill="#38b154"
                                        stroke="#1c1231"
                                        strokeWidth="2"
                                    />
                                    <g transform="translate(14, 66) scale(0.65)">
                                        <path
                                            d="M5 5 L25 5 L20 25 L10 25 Z"
                                            fill="none"
                                            stroke="#1c1231"
                                            strokeWidth="2.2"
                                        />
                                        <path
                                            d="M5 5 Q 15 -5 25 5"
                                            fill="none"
                                            stroke="#1c1231"
                                            strokeWidth="2"
                                        />
                                        <path
                                            d="M5 12 L23 12 M10 5 L8 25 M15 5 L15 25 M20 5 L17 25"
                                            stroke="#1c1231"
                                            strokeWidth="1"
                                        />
                                    </g>
                                    <circle cx="37" cy="38" r="5" fill="white" stroke="#1c1231" strokeWidth="1.5" />
                                    <circle cx="63" cy="38" r="5" fill="white" stroke="#1c1231" strokeWidth="1.5" />
                                    <path
                                        d="M37 43 Q 35 56 33 59"
                                        fill="none"
                                        stroke="#38bdf8"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M63 43 Q 65 56 67 59"
                                        fill="none"
                                        stroke="#38bdf8"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M32 55 Q 37 43 41 49"
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M68 55 Q 63 43 59 49"
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>

                            <div className="text-[#333333] text-[14px] font-medium max-w-[420px] space-y-1.5 mb-8 leading-relaxed select-none">
                                <p>Наша Жабка обшукала все латаття, але нічого тут не знайшла.</p>
                                <p>Твоє ідеальне замовлення чекає в каталозі.</p>
                            </div>

                            <Link
                                to="/catalog" // Замінив на /catalog, як зазвичай роблять для такої кнопки
                                className="bg-[#42b44d] text-white font-semibold text-[14px] px-10 py-3 rounded-lg hover:bg-[#39a343] transition shadow-sm active:scale-95 duration-150 inline-block"
                            >
                                Каталог товарів
                            </Link>
                        </div>
                    ) : (
                        /* ===== ЗАПОВНЕНИЙ КОШИК ===== */
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-3">
                                {cartItems.map((item) => (
                                    <div
                                        key={item.product.id}
                                        className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative"
                                    >
                                        <div className="flex items-center gap-4 min-w-0">
                                            <div className="w-20 h-20 rounded-xl flex items-center justify-center shrink-0 bg-gray-50 overflow-hidden">
                                                {item.product.mainImageUrl ? (
                                                    <img
                                                        src={item.product.mainImageUrl}
                                                        alt={item.product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                    </svg>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="text-gray-900 font-bold text-[14px] leading-snug">
                                                    {item.product.name}
                                                </h3>
                                                <p className="text-[11px] text-gray-400 mt-1">
                                                    Продавець: <span className="text-gray-600 font-medium">Froggy Place</span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-gray-50">
                                            <div className="flex items-center bg-gray-100 rounded-lg p-0.5 select-none">
                                                <button className="w-7 h-7 flex items-center justify-center font-bold text-gray-500 hover:text-gray-900 transition active:scale-95">
                                                    -
                                                </button>
                                                <span className="w-8 text-center font-bold text-gray-800 text-[13px]">
                                                    {item.quantity}
                                                </span>
                                                <button className="w-7 h-7 flex items-center justify-center font-bold text-gray-500 hover:text-gray-900 transition active:scale-95">
                                                    +
                                                </button>
                                            </div>
                                            <span className="text-[16px] font-black text-gray-900 whitespace-nowrap">
                                                {formatPrice(item.product.price * item.quantity)} грн
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.product.id)}
                                            className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition p-1"
                                            title="Видалити"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Додаткова інформація та кнопки */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50 rounded-xl p-4 mt-2">
                                <div className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
                                    <span>За ці товари ви отримаєте {bonusCoins} Froggy coin</span>
                                    <span className="w-4 h-4 bg-yellow-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center shadow-sm">
                                        🪙
                                    </span>
                                </div>
                                <div className="flex items-baseline justify-between sm:justify-end gap-4">
                                    <span className="text-[13px] font-bold text-gray-800">Загалом</span>
                                    <span className="text-[20px] font-black text-gray-900">
                                        {formatPrice(totalPrice)} грн
                                    </span>
                                </div>
                            </div>

                            {/* Action buttons */}
                            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-2">
                                <button
                                    onClick={() => navigate(-1)}
                                    className="text-center bg-gray-100 text-gray-700 font-semibold text-[13px] px-6 py-3 rounded-lg hover:bg-gray-200 transition active:scale-95 order-2 sm:order-1"
                                >
                                    Продовжити покупки
                                </button>
                                <Link
                                    to="/checkout"
                                    className="text-center bg-[#42b44d] text-white font-semibold text-[13px] px-8 py-3 rounded-lg hover:bg-[#39a343] transition shadow-md active:scale-95 order-1 sm:order-2"
                                >
                                    Оформити замовлення
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}