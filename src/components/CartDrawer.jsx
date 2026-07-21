// src/components/CartDrawer.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import useCartStore from "../stores/cartStore";

export default function CartDrawer({ isOpen, onClose }) {
    const { cartItems, removeFromCart } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const formatPrice = (price) => {
        return price.toLocaleString("uk-UA");
    };

    if (!mounted) return null;

    return createPortal(
        /* ДОДАНО: style={{ zIndex: 99999 }} щоб точно перекрити Header */
        <div
            className={`fixed inset-0 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
            style={{ zIndex: 99999 }}
        >
            {/* Затемнений фон */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
                onClick={onClose}
            ></div>

            {/* Бічна панель */}
            <div
                className={`absolute top-0 right-0 h-full w-full max-w-[420px] bg-[#fcfcfc] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* ШАПКА КОШИКА */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white shrink-0">
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                        </svg>
                        <h2 className="text-[17px] font-bold text-gray-900">Кошик</h2>
                        <span className="bg-[#42b44d] text-white text-[12px] font-bold px-2 py-0.5 rounded-full flex items-center justify-center min-w-[24px] h-[24px]">
                            {totalItems}
                        </span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition p-1">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* ТІЛО КОШИКА */}
                <div className="flex-1 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full px-6 text-center bg-white">
                            <div className="mb-6">
                                <svg width="110" height="110" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22 35H32L44 75H88L98 45H36" stroke="#A0AEC0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M40 45H98" stroke="#A0AEC0" strokeWidth="3" strokeLinecap="round" />
                                    <path d="M42 55H92" stroke="#A0AEC0" strokeWidth="3" strokeLinecap="round" />
                                    <path d="M43 65H89" stroke="#A0AEC0" strokeWidth="3" strokeLinecap="round" />
                                    <path d="M58 45V75" stroke="#A0AEC0" strokeWidth="3" strokeLinecap="round" />
                                    <path d="M74 45V75" stroke="#A0AEC0" strokeWidth="3" strokeLinecap="round" />
                                    <circle cx="50" cy="88" r="5" fill="#60A5FA" />
                                    <circle cx="82" cy="88" r="5" fill="#60A5FA" />
                                    <circle cx="98" cy="45" r="4" fill="#60A5FA" />
                                </svg>
                            </div>

                            <h3 className="text-[18px] font-bold text-gray-800 mb-2">Кошик порожній</h3>
                            <p className="text-[14px] text-gray-400 mb-7 font-medium">Додайте товари, щоб продовжити</p>

                            <Link
                                to="/"
                                onClick={onClose}
                                className="bg-[#42b44d] text-white font-semibold text-[15px] px-8 py-3 rounded-[10px] hover:bg-[#39a343] transition shadow-sm inline-block w-auto"
                            >
                                Перейти до каталогу
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4 p-6 min-h-full">
                            {cartItems.map((item) => (
                                <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="relative bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)]">

                                    <div className="w-[72px] h-[72px] rounded-xl bg-gray-50 flex items-center justify-center shrink-0 p-1 border border-gray-50">
                                        {item.product.mainImageUrl ? (
                                            <img src={item.product.mainImageUrl} alt={item.product.name} className="w-full h-full object-contain" />
                                        ) : (
                                            <span className="text-3xl">{item.product.emoji || "📦"}</span>
                                        )}
                                    </div>

                                    <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
                                        <div className="pr-6">
                                            <h3 className="text-gray-900 font-bold text-[14px] leading-snug truncate">
                                                {item.product.name}
                                            </h3>
                                            {(item.selectedColor || item.selectedSize) && (
                                                <p className="text-[12px] text-gray-400 mt-1">
                                                    {item.selectedColor}{item.selectedColor && item.selectedSize && ', '}{item.selectedSize}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between mt-3">
                                            <span className="text-[16px] font-extrabold text-gray-900">
                                                {formatPrice(item.product.price * item.quantity)} грн
                                            </span>

                                            <div className="flex items-center border border-gray-200 rounded-[10px] h-8 bg-white overflow-hidden shadow-sm">
                                                <button className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-50 transition font-medium">−</button>
                                                <span className="w-8 text-center text-[13px] font-semibold text-gray-900">{item.quantity}</span>
                                                <button className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-50 transition font-medium">+</button>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.product.id)}
                                        className="absolute top-3.5 right-3.5 text-gray-300 hover:text-red-400 transition"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* ФУТЕР */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-100 bg-white shrink-0">
                        <div className="flex items-center justify-between mb-5">
                            <span className="text-[15px] font-semibold text-gray-600">Разом:</span>
                            <span className="text-[22px] font-black text-gray-900 tracking-tight">{formatPrice(totalPrice)} грн</span>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            <Link
                                to="/checkout"
                                onClick={onClose}
                                className="w-full bg-[#42b44d] text-white text-center font-semibold text-[15px] py-3.5 rounded-xl hover:bg-[#39a343] transition shadow-sm"
                            >
                                Оформити замовлення
                            </Link>
                            <button
                                onClick={onClose}
                                className="w-full bg-white border border-gray-200 text-gray-700 font-semibold text-[15px] py-3.5 rounded-xl hover:bg-gray-50 transition"
                            >
                                Продовжити покупки
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}