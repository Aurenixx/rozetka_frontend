// src/pages/CheckoutPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../stores/cartStore";
import useAuthStore from "../stores/authStore";
import useOrderStore from "../stores/orderStore";

export default function CheckoutPage() {
    const { cartItems, clearCart } = useCartStore();
    const { customer } = useAuthStore();
    const { createOrder, isLoading: isCreatingOrder, error: orderError } = useOrderStore();
    const navigate = useNavigate();

    // Стани для форми
    const [deliveryMethod, setDeliveryMethod] = useState("np_branch");
    const [paymentMethod, setPaymentMethod] = useState("upon_receipt");
    const [promoCode, setPromoCode] = useState("");
    const [isPromoOpen, setIsPromoOpen] = useState(false);
    const [isRecipientOpen, setIsRecipientOpen] = useState(false);

    // Стан для модального вікна
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [orderNumber, setOrderNumber] = useState("");

    // Розрахунки
    const itemsTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const deliveryCost = itemsTotal > 0 ? 100 : 0;
    const totalToPay = itemsTotal + deliveryCost;
    const froggyCoins = Math.max(1, Math.floor(totalToPay / 75)); // Приблизний розрахунок бонусів

    const formatPrice = (price) => price.toLocaleString("uk-UA");

    // Обробка натискання "Оформити замовлення"
    const handleCheckoutSubmit = async () => {
        if (!customer || cartItems.length === 0 || isCreatingOrder) return;

        const order = await createOrder(
            `Полтава, ${deliveryMethod}`,
            cartItems.map((item) => ({
                productId: item.product.id,
                quantity: item.quantity,
            })),
            `Доставка: ${deliveryMethod}; оплата: ${paymentMethod}`
        );

        if (!order) return;

        setOrderNumber(String(order.id));
        setIsSuccessModalOpen(true);
        clearCart();
    };

    const handleCloseModalAndGoHome = () => {
        setIsSuccessModalOpen(false);
        navigate("/");
    };

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen pb-16 font-sans">
            <div className="max-w-[1000px] mx-auto px-4 pt-5 pb-2">
                {/* Хлібні крихти */}
                <p className="text-[12px] text-gray-400 mb-1">
                    <Link to="/" className="hover:text-[#42b44d] transition-colors">Froggy Place</Link>
                    <span className="mx-1.5">›</span>
                    <Link to="/cart" className="hover:text-[#42b44d] transition-colors">Кошик</Link>
                    <span className="mx-1.5">›</span>
                    <span className="text-gray-700 font-medium">Оформлення замовлення</span>
                </p>
                <h1 className="text-[22px] font-bold text-gray-900">Оформлення замовлення</h1>
            </div>

            {/* ОСНОВНА СІТКА */}
            <div className="max-w-[1000px] mx-auto px-4 pb-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">

                {/* ======= ЛІВА КОЛОНКА ======= */}
                <div className="space-y-4">

                    {/* 1. Блок авторизації (якщо не авторизований) */}
                    {!customer && (
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <p className="text-[13px] font-semibold text-gray-800 mb-3">Увійдіть для оформлення замовлення</p>
                            <div className="max-w-[260px] space-y-2">
                                <div>
                                    <label className="text-[11px] text-gray-500 mb-0.5 block">Номер телефону</label>
                                    <input
                                        type="tel"
                                        defaultValue="+380"
                                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition"
                                    />
                                </div>
                                <button className="w-full bg-[#42b44d] text-white py-2.5 rounded-xl font-semibold text-[13px] hover:bg-[#39a343] transition">
                                    Продовжити
                                </button>
                                <p className="text-[11px] text-gray-400 leading-relaxed">
                                    Продовжуючи, ви підтверджуєте, що згодні увійти до облікового запису Froggy Place та надаєте згоду на обробку персональних даних.
                                </p>
                            </div>
                            <div className="flex items-center gap-3 my-3 max-w-[260px]">
                                <div className="flex-1 h-px bg-gray-100"></div>
                                <span className="text-[11px] text-gray-400">або увійдіть за допомогою</span>
                                <div className="flex-1 h-px bg-gray-100"></div>
                            </div>
                            <div className="flex flex-col gap-2 max-w-[260px]">
                                <button className="border border-gray-200 rounded-xl py-2 flex items-center justify-center gap-2 text-[12px] font-medium text-gray-700 hover:border-[#42b44d] hover:bg-gray-50 transition">
                                    🍎 Продовжити через Apple
                                </button>
                                <button className="border border-gray-200 rounded-xl py-2 flex items-center justify-center gap-2 text-[12px] font-medium text-gray-700 hover:border-[#42b44d] hover:bg-gray-50 transition">
                                    <span className="font-bold">G</span> Продовжити через Google
                                </button>
                                <button className="border border-gray-200 rounded-xl py-2 flex items-center justify-center gap-2 text-[12px] font-medium text-gray-700 hover:border-[#42b44d] hover:bg-gray-50 transition">
                                    👤 Продовжити через Facebook
                                </button>
                            </div>
                        </div>
                    )}

                    {/* 2. Ваше замовлення */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-bold text-[15px] text-gray-900">Ваше замовлення</h2>
                            <span className="text-[12px] text-gray-400">Продавець: Froggy Place</span>
                        </div>
                        <div className="space-y-3">
                            {cartItems.map((item, i) => (
                                <div key={`${item.product.id}-${i}`} className={`flex gap-3 items-start py-3 ${i > 0 ? 'border-t border-gray-50' : ''}`}>
                                    <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-3xl shrink-0 p-1">
                                        {item.product.mainImageUrl ? (
                                            <img src={item.product.mainImageUrl} alt={item.product.name} className="w-full h-full object-contain" />
                                        ) : (
                                            <span>{item.product.emoji || "🛏️"}</span>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[13px] font-semibold text-gray-800 leading-tight">{item.product.name}</p>
                                        <p className="text-[11px] text-gray-400 mt-0.5">{item.selectedColor || "Рожевий"}, {item.selectedSize || "50×50"}</p>
                                        <p className="text-[13px] font-bold text-gray-900 mt-1">{formatPrice(item.product.price)} грн × {item.quantity} од.</p>
                                    </div>
                                </div>
                            ))}
                            {cartItems.length === 0 && (
                                <div className="flex gap-3 items-start py-3">
                                    <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-3xl shrink-0">🛏️</div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[13px] font-semibold text-gray-800 leading-tight">Декоративна подушка Wave (комплект 2 шт.)</p>
                                        <p className="text-[11px] text-gray-400 mt-0.5">Рожевий, 50×50</p>
                                        <p className="text-[13px] font-bold text-gray-900 mt-1">1 890 грн × 1 од.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <Link to="/cart" className="text-[12px] text-[#42b44d] hover:underline mt-3 flex items-center gap-1 inline-flex">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            Редагувати замовлення
                        </Link>
                    </div>

                    {/* 3. Ваші контактні дані */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <h2 className="font-bold text-[15px] text-gray-900 mb-4">Ваші контактні дані</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] text-gray-500 mb-1 block">Прізвище</label>
                                <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                            </div>
                            <div>
                                <label className="text-[11px] text-gray-500 mb-1 block">Ім'я</label>
                                <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                            </div>
                            <div>
                                <label className="text-[11px] text-gray-500 mb-1 block">По батькові</label>
                                <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                            </div>
                            <div>
                                <label className="text-[11px] text-gray-500 mb-1 block">Мобільний телефон</label>
                                <div className="relative">
                                    <input type="tel" placeholder="+380(000)000-00-00" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition pr-8" />
                                    <button className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#42b44d] transition">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 4. Місто */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">📍</span>
                                <span className="font-bold text-[15px] text-gray-900">Місто</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[13px] text-gray-600">Полтава</span>
                                <button className="text-gray-400 hover:text-[#42b44d] transition">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* 5. Доставка */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <h2 className="font-bold text-[15px] text-gray-900 mb-4">Доставка</h2>
                        <div className="space-y-1">
                            {[
                                { id: 'own_store', label: 'Самовивіз з наших магазинів', icon: '🏪', bg: 'text-base' },
                                { id: 'courier', label: 'Кур\'єр на вашу адресу', icon: '🚚', bg: 'text-base' },
                                { id: 'nova_self', label: 'Самовивіз з Нової Пошти', icon: 'НП', bg: 'w-5 h-5 bg-yellow-400 rounded flex items-center justify-center text-[9px] font-black text-gray-900' },
                                { id: 'nova_post', label: 'Самовивіз з поштоматів Нової Пошти', icon: 'НП', bg: 'w-5 h-5 bg-yellow-400 rounded flex items-center justify-center text-[9px] font-black text-gray-900' },
                                { id: 'ukrpost', label: 'Самовивіз з УКРПОШТИ', icon: 'УП', bg: 'w-5 h-5 bg-yellow-500 rounded flex items-center justify-center text-[8px] font-black text-white' },
                                { id: 'meest', label: 'Самовивіз з Meest ПОШТА', icon: 'M', bg: 'w-5 h-5 bg-orange-500 rounded flex items-center justify-center text-[8px] font-black text-white' },
                                { id: 'meest_post', label: 'Самовивіз з поштоматів Meest Пошти', icon: 'M', bg: 'w-5 h-5 bg-orange-500 rounded flex items-center justify-center text-[8px] font-black text-white' },
                            ].map((item) => {
                                const isSelected = deliveryMethod === item.id;
                                return (
                                    <label
                                        key={item.id}
                                        className={`flex items-center justify-between px-3 py-3 rounded-xl cursor-pointer transition ${isSelected ? 'selected border border-[#bbf7d0] bg-[#f0fdf4]' : 'hover:bg-[#f9fafb]'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="radio"
                                                name="delivery"
                                                value={item.id}
                                                checked={isSelected}
                                                onChange={(e) => setDeliveryMethod(e.target.value)}
                                                className="shrink-0 accent-[#42b44d]"
                                            />
                                            <div className="flex items-center gap-2">
                                                <div className={item.bg}>{item.icon}</div>
                                                <span className="text-[13px] text-gray-700">{item.label}</span>
                                            </div>
                                        </div>
                                        <span className="text-[13px] font-semibold text-gray-700 shrink-0">100 грн.</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* 6. Оплата */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <h2 className="font-bold text-[15px] text-gray-900 mb-4">Оплата</h2>
                        <div className="space-y-1">
                            {[
                                { id: 'on_delivery', title: 'Оплата під час отримання товару' },
                                { id: 'online', title: 'Оплатити зараз' },
                                { id: 'cashless_legal', title: 'Безготівковими для юридичних осіб', sub: 'Оплата для юридичних осіб через розрахунковий рахунок' },
                                { id: 'cashless_person', title: 'Безготівковий для фізичних осіб', sub: 'Оплата для фізичних осіб через розрахунковий рахунок' },
                                { id: 'credit', title: 'Кредит та оплата частинами', sub: 'Оформлення кредиту з банком-партнером' },
                            ].map((item) => {
                                const isSelected = paymentMethod === item.id;
                                return (
                                    <label
                                        key={item.id}
                                        className={`flex items-start gap-3 px-3 py-3 rounded-xl cursor-pointer transition ${isSelected ? 'selected border border-[#bbf7d0] bg-[#f0fdf4]' : 'hover:bg-[#f9fafb]'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value={item.id}
                                            checked={isSelected}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            className="mt-0.5 shrink-0 accent-[#42b44d]"
                                        />
                                        <div>
                                            <p className="text-[13px] text-gray-800 font-medium">{item.title}</p>
                                            {item.sub && <p className="text-[11px] text-gray-400 mt-0.5">{item.sub}</p>}
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    {/* 7. Отримувач */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => setIsRecipientOpen(!isRecipientOpen)}>
                            <h2 className="font-bold text-[15px] text-gray-900">Отримувач</h2>
                            <button className="w-7 h-7 border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:border-[#42b44d] hover:text-[#42b44d] transition">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isRecipientOpen ? "M20 12H4" : "M12 4v16m8-8H4"} />
                                </svg>
                            </button>
                        </div>
                        {isRecipientOpen && (
                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] text-gray-500 mb-1 block">Прізвище</label>
                                    <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                                </div>
                                <div>
                                    <label className="text-[11px] text-gray-500 mb-1 block">Ім'я</label>
                                    <input type="text" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-[11px] text-gray-500 mb-1 block">Телефон отримувача</label>
                                    <input type="tel" placeholder="+380" className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Кнопка мобільна */}
                    <button
                        onClick={handleCheckoutSubmit}
                        disabled={isCreatingOrder || !customer || cartItems.length === 0}
                        className="w-full lg:hidden bg-[#42b44d] text-white py-3.5 rounded-xl font-bold text-[15px] hover:bg-[#39a343] transition shadow-sm"
                    >
                        {isCreatingOrder ? "Оформлення..." : "Оформити замовлення"}
                    </button>
                    {orderError && <p className="text-center text-[12px] text-red-600">{orderError}</p>}
                </div>

                {/* ======= ПРАВА КОЛОНКА (Підсумок) ======= */}
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 lg:sticky lg:top-[68px]">

                        {/* Промо */}
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[13px] font-semibold text-gray-700">Промокоди</span>
                            <button onClick={() => setIsPromoOpen(!isPromoOpen)} className="text-[#42b44d] hover:text-[#39a343] transition">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isPromoOpen ? "M20 12H4" : "M12 4v16m8-8H4"} />
                                </svg>
                            </button>
                        </div>
                        {isPromoOpen && (
                            <div className="mb-4">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Введіть промокод"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-[12px] focus:outline-none focus:border-[#42b44d] transition"
                                    />
                                    <button className="bg-[#42b44d] text-white px-4 py-2 rounded-xl text-[12px] font-semibold hover:bg-[#39a343] transition">
                                        Застосувати
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Summary lines */}
                        <div className="space-y-3 border-t border-gray-50 pt-4">
                            <div className="flex justify-between items-center">
                                <span className="text-[13px] text-gray-500">Товар на суму</span>
                                <span className="text-[13px] font-semibold text-gray-800">{formatPrice(itemsTotal > 0 ? itemsTotal : 1890)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[13px] text-gray-500">Вартість доставки</span>
                                <span className="text-[13px] font-semibold text-gray-800">100</span>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                                <span className="text-[15px] font-bold text-gray-900">До сплати</span>
                                <span className="text-[22px] font-extrabold text-gray-900">{formatPrice((itemsTotal > 0 ? itemsTotal : 1890) + 100)}</span>
                            </div>
                        </div>

                        {/* Bonus */}
                        <div className="mt-4 flex items-center gap-2 bg-[#fff8e1] rounded-xl px-3 py-2.5">
                            <span className="text-base">🪙</span>
                            <p className="text-[12px] text-gray-700">Ви отримаєте <span className="font-bold text-[#f59e0b]">{froggyCoins} Froggy coins</span></p>
                        </div>

                        {/* Submit */}
                        <button
                            onClick={handleCheckoutSubmit}
                            disabled={isCreatingOrder || !customer || cartItems.length === 0}
                            className="hidden lg:block w-full mt-4 bg-[#42b44d] text-white py-3.5 rounded-xl font-bold text-[14px] hover:bg-[#39a343] transition shadow-sm"
                        >
                            {isCreatingOrder ? "Оформлення..." : "Оформити замовлення"}
                        </button>

                        {orderError && <p className="mt-3 text-center text-[12px] text-red-600">{orderError}</p>}

                        <p className="mt-3 text-[11px] text-gray-400 leading-relaxed text-center">
                            Натискаючи кнопку, ви погоджуєтесь з <Link to="/terms" className="text-[#42b44d] hover:underline">умовами надання послуг</Link> та <Link to="/privacy" className="text-[#42b44d] hover:underline">умовами обробки персональних даних</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* ===== SUCCESS MODAL ===== */}
            {isSuccessModalOpen && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-[380px] w-full mx-4 p-8 text-center shadow-2xl relative z-10">
                        <div className="text-6xl mb-4">🎉</div>
                        <h2 className="text-[20px] font-bold text-gray-900 mb-2">Замовлення оформлено!</h2>
                        <p className="text-[13px] text-gray-500 mb-1">Номер замовлення: <span className="font-bold text-gray-800">{orderNumber}</span></p>
                        <p className="text-[13px] text-gray-500 mb-6">Очікуйте підтвердження на вашому телефоні</p>
                        <button
                            onClick={handleCloseModalAndGoHome}
                            className="block w-full bg-[#42b44d] text-white py-3 rounded-xl font-semibold hover:bg-[#39a343] transition mb-2"
                        >
                            На головну
                        </button>
                        <Link
                            to="/search"
                            onClick={() => setIsSuccessModalOpen(false)}
                            className="block w-full border border-gray-200 text-gray-600 py-3 rounded-xl font-medium hover:border-[#42b44d] hover:text-[#42b44d] transition"
                        >
                            Продовжити покупки
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
