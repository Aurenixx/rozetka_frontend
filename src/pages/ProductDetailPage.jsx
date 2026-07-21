// src/pages/ProductDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useProductStore from "../stores/productStore";
import useCartStore from "../stores/cartStore";
import useReviewStore from "../stores/reviewStore";
import useAuthStore from "../stores/authStore";
import CartDrawer from "../components/CartDrawer"; // Додано імпорт кошика

export default function ProductDetailPage() {
    const { id } = useParams();

    const { selectedProduct, isLoading: productLoading, fetchProductById } = useProductStore();
    const { addToCart } = useCartStore();
    const { reviews, isLoading: reviewsLoading, fetchReviewsByProductId, addReview } = useReviewStore();
    const { customer } = useAuthStore();

    // Локальні стани для інтерфейсу
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState("Рожевий");
    const [selectedSize, setSelectedSize] = useState("40×40");
    const [activeTab, setActiveTab] = useState("tab-desc");
    const [isWishlisted, setIsWishlisted] = useState(false);

    // ДОДАНО: Стан для керування видимістю кошика
    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

    // Стани для відгуків
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState("");

    useEffect(() => {
        if (id) {
            fetchProductById(id);
            fetchReviewsByProductId(id);
        }
    }, [id, fetchProductById, fetchReviewsByProductId]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!reviewText.trim()) return;

        const authorName = customer ? customer.firstName : "Гість";

        const success = await addReview(id, authorName, rating, reviewText);
        if (success) {
            setReviewText("");
            setRating(5);
        }
    };

    const handleAddToCart = () => {
        const productToAdd = {
            ...selectedProduct,
            quantity,
            selectedColor,
            selectedSize,
        };
        addToCart(productToAdd);

        // ДОДАНО: Відкриваємо дровер після додавання товару
        setIsCartDrawerOpen(true);
    };

    if (productLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#42b44d]"></div>
            </div>
        );
    }

    if (!selectedProduct) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center px-4">
                <div className="text-4xl mb-3">🐸</div>
                <h2 className="text-lg font-bold text-gray-800">Товар не знайдено</h2>
                <Link to="/" className="text-[#42b44d] hover:underline mt-2 text-sm">Повернутися до каталогу</Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1320px] mx-auto px-4 py-4 page-enter">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-[12px] text-gray-400 mb-4">
                <Link to="/" className="hover:text-[#42b44d] transition-colors">Froggy Place</Link>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7-7" />
                </svg>
                <span className="hover:text-[#42b44d] transition-colors cursor-pointer">{selectedProduct.categoryName || "Каталог"}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7-7" />
                </svg>
                <span className="text-gray-700 font-medium">{selectedProduct.name}</span>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

                {/* LEFT: Images */}
                <div className="flex gap-3 h-full max-h-[500px]">
                    <div className="flex flex-col gap-2 w-[72px] shrink-0 overflow-y-auto">
                        <button className="thumb-btn w-[72px] h-[72px] rounded-xl border-2 border-[#42b44d] bg-gray-50 flex items-center justify-center p-1 active">
                            {/* Мініатюра: фото або маленьке емодзі */}
                            {selectedProduct.mainImageUrl ? (
                                <img src={selectedProduct.mainImageUrl} alt="thumb" className="w-full h-full object-contain rounded-lg" />
                            ) : (
                                <span className="text-3xl">{selectedProduct.emoji || "📦"}</span>
                            )}
                        </button>
                    </div>
                    {/* Main image */}
                    <div className="flex-1 rounded-2xl bg-white flex items-center justify-center relative border border-gray-100 overflow-hidden">

                        {/* Головне фото або велике емодзі */}
                        {selectedProduct.mainImageUrl ? (
                            <img src={selectedProduct.mainImageUrl} alt={selectedProduct.name} className="w-full h-full object-contain p-4" />
                        ) : (
                            <span className="text-[120px] drop-shadow-md">{selectedProduct.emoji || "📦"}</span>
                        )}

                        <button
                            onClick={() => setIsWishlisted(!isWishlisted)}
                            className={`absolute top-4 right-4 w-9 h-9 bg-white rounded-full shadow flex items-center justify-center transition ${isWishlisted ? 'text-red-400' : 'text-gray-300 hover:text-red-400'}`}
                        >
                            <svg className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                        {selectedProduct.isNew && (
                            <span className="absolute top-4 left-4 bg-[#42b44d] text-white text-[11px] font-bold px-2 py-0.5 rounded-lg">Новинка</span>
                        )}
                    </div>
                </div>

                {/* RIGHT: Info */}
                <div className="flex flex-col gap-4">
                    <div>
                        <p className="text-[12px] text-gray-400 mb-1">{selectedProduct.brand} • Артикул: {selectedProduct.id || "N/A"}</p>
                        <h1 className="text-[22px] font-bold text-gray-900 leading-snug">{selectedProduct.name}</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <span className="text-yellow-400">★★★★★</span>
                            <span className="text-[13px] font-semibold text-gray-700">4.9</span>
                        </div>
                        <button className="text-[12px] text-[#42b44d] hover:underline" onClick={() => setActiveTab('tab-reviews')}>({reviews.length} відгуків)</button>
                    </div>

                    <div className="flex items-baseline gap-3">
                        <span className="text-[32px] font-extrabold text-gray-900">{selectedProduct.price} грн</span>
                        {selectedProduct.oldPrice && (
                            <>
                                <span className="text-[18px] text-gray-400 line-through">{selectedProduct.oldPrice} грн</span>
                                <span className="bg-red-100 text-red-600 text-[12px] font-bold px-2 py-0.5 rounded-lg">Знижка</span>
                            </>
                        )}
                    </div>

                    <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl px-4 py-3 flex items-center gap-3">
                        <span className="text-xl">🚚</span>
                        <div>
                            <p className="text-[13px] font-semibold text-gray-800">Безкоштовна доставка</p>
                            <p className="text-[11px] text-gray-500">Нова Пошта • орієнтовно завтра</p>
                        </div>
                    </div>

                    {/* Color Selection */}
                    <div>
                        <p className="text-[13px] font-semibold text-gray-700 mb-2">Колір: <span className="font-normal text-gray-500">{selectedColor}</span></p>
                        <div className="flex gap-2">
                            {['Рожевий', 'Бежевий', 'Сірий', 'Синій'].map(color => (
                                <button
                                    key={color}
                                    onClick={() => setSelectedColor(color)}
                                    className={`w-7 h-7 rounded-full border-2 border-transparent transition ${selectedColor === color ? 'outline outline-2 outline-[#42b44d] outline-offset-2' : 'hover:outline hover:outline-2 hover:outline-gray-300 hover:outline-offset-2'}`}
                                    style={{
                                        backgroundColor: color === 'Рожевий' ? '#f9a8d4' : color === 'Бежевий' ? '#fde68a' : color === 'Сірий' ? '#9ca3af' : '#60a5fa'
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Size Selection */}
                    <div>
                        <p className="text-[13px] font-semibold text-gray-700 mb-2">Розмір:</p>
                        <div className="flex gap-2 flex-wrap">
                            {['40×40', '50×50', '50×70'].map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`border rounded-lg px-3 py-1.5 text-[12px] transition ${selectedSize === size ? 'border-[#42b44d] bg-[#eafbef] text-[#1f7a33] font-semibold' : 'border-gray-200 text-gray-600 hover:border-[#42b44d]'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden h-11 shrink-0">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#42b44d] transition text-lg font-bold">−</button>
                            <input type="number" value={quantity} readOnly className="w-10 h-full text-center text-[13px] font-semibold outline-none bg-white" />
                            <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-[#42b44d] transition text-lg font-bold">+</button>
                        </div>
                        <button onClick={handleAddToCart} className="flex-1 bg-[#42b44d] text-white h-11 rounded-xl font-semibold text-[13px] hover:bg-[#39a343] transition shadow-sm flex items-center justify-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" /></svg>
                            Додати в кошик
                        </button>
                        <button className="flex-1 border border-[#42b44d] text-[#42b44d] h-11 rounded-xl font-semibold text-[13px] hover:bg-[#eafbef] transition">
                            Купити зараз
                        </button>
                    </div>

                    {/* 4 Блоки з перевагами (Гарантії) */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                            <span className="text-blue-500 text-lg">🔄</span>
                            <span className="text-[12px] font-medium text-gray-600">Повернення 14 днів</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                            <span className="text-green-500 text-lg">✅</span>
                            <span className="text-[12px] font-medium text-gray-600">Офіційна гарантія</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                            <span className="text-orange-400 text-lg">🔒</span>
                            <span className="text-[12px] font-medium text-gray-600">Безпечна оплата</span>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                            <span className="text-green-600 text-lg">🌿</span>
                            <span className="text-[12px] font-medium text-gray-600">Еко-матеріали</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8">
                <div className="flex border-b border-gray-100 px-6">
                    <button onClick={() => setActiveTab('tab-desc')} className={`text-[13px] py-4 pr-6 border-b-2 transition ${activeTab === 'tab-desc' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Опис</button>
                    <button onClick={() => setActiveTab('tab-specs')} className={`text-[13px] py-4 px-6 border-b-2 transition ${activeTab === 'tab-specs' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Характеристики</button>
                    <button onClick={() => setActiveTab('tab-reviews')} className={`text-[13px] py-4 px-6 border-b-2 transition ${activeTab === 'tab-reviews' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Відгуки ({reviews.length})</button>
                </div>

                {/* Tab Content: Description */}
                {activeTab === 'tab-desc' && (
                    <div className="px-6 py-5 text-[13px] text-gray-600 leading-relaxed space-y-3">
                        <p>{selectedProduct.description}</p>
                    </div>
                )}

                {/* Tab Content: Specs */}
                {activeTab === 'tab-specs' && (
                    <div className="px-6 py-5">
                        <table className="w-full text-[13px]">
                            <tbody className="divide-y divide-gray-50">
                                <tr><td className="py-2.5 text-gray-500 w-1/2">Бренд</td><td className="py-2.5 font-medium text-gray-800">{selectedProduct.brand}</td></tr>
                                <tr><td className="py-2.5 text-gray-500">Країна виробника</td><td className="py-2.5 font-medium text-gray-800">Україна</td></tr>
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Tab Content: Reviews */}
                {activeTab === 'tab-reviews' && (
                    <div className="px-6 py-5 space-y-6">

                        {/* Форма відгуку */}
                        {customer ? (
                            <form onSubmit={handleReviewSubmit} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                                <h3 className="font-bold text-gray-900 mb-4 text-[14px]">Залишити відгук</h3>
                                <div className="mb-4">
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Ваша оцінка</label>
                                    <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full md:w-64 border border-gray-200 rounded-lg px-3 py-2 text-[13px] outline-none focus:border-[#42b44d] transition bg-white">
                                        <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                                        <option value={4}>⭐⭐⭐⭐ (4)</option>
                                        <option value={3}>⭐⭐⭐ (3)</option>
                                        <option value={2}>⭐⭐ (2)</option>
                                        <option value={1}>⭐ (1)</option>
                                    </select>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Ваші враження</label>
                                    <textarea
                                        value={reviewText}
                                        onChange={(e) => setReviewText(e.target.value)}
                                        placeholder="Напишіть ваші враження про товар..."
                                        rows="3"
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13px] outline-none focus:border-[#42b44d] transition resize-none"
                                        required
                                    />
                                </div>
                                <button type="submit" className="bg-[#42b44d] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#39a343] transition shadow-sm">
                                    Відправити відгук
                                </button>
                            </form>
                        ) : (
                            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 text-[13px] text-orange-800">
                                Будь ласка, <Link to="/login" className="font-bold underline hover:text-orange-900">увійдіть</Link>, щоб залишити відгук.
                            </div>
                        )}

                        {/* Список відгуків */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 text-[14px]">Відгуки покупців</h3>
                            {reviewsLoading ? (
                                <p className="text-[13px] text-gray-500">Завантаження відгуків...</p>
                            ) : reviews.length === 0 ? (
                                <p className="text-[13px] text-gray-500">Ще немає відгуків. Будьте першим!</p>
                            ) : (
                                <div className="grid gap-4">
                                    {reviews.map((review) => (
                                        <div key={review.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-[#42b44d] rounded-full flex items-center justify-center text-white text-[12px] font-bold uppercase">
                                                        {review.author ? review.author.charAt(0) : ""}
                                                    </div>
                                                    <span className="text-[13px] font-semibold text-gray-800">{review.author}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-yellow-400 text-[10px]">
                                                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                                                </div>
                                            </div>
                                            <p className="text-[13px] text-gray-600 leading-relaxed ml-10">{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Схожі товари */}
            <div className="mt-12 mb-4">
                <h2 className="text-[18px] font-bold text-gray-900 mb-5">Схожі товари</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 select-none">

                    {[
                        { id: 1, icon: "🛏️", bg: "bg-purple-50", name: "Подушка MirSon 1506 Royal Pearl DeLuxe memory", price: "1 669" },
                        { id: 2, icon: "🧠", bg: "bg-blue-50", name: "Подушка ортопедична HighFoam Medium Relax", price: "1 029" },
                        { id: 3, icon: "🌿", bg: "bg-yellow-50", name: "Пухова подушка MirSon №1801 Bio-Beige 90%", price: "1 009" },
                        { id: 4, icon: "🐱", bg: "bg-pink-50", name: "Подушка Руно Grey Cat антиалергенна 40x40", price: "329" },
                        { id: 5, icon: "🌙", bg: "bg-teal-50", name: "Подушка Sonex антиалергенна Relax+ 50x70", price: "554" }
                    ].map((item) => (
                        <div key={item.id} className="min-w-[220px] w-[220px] bg-white rounded-2xl border border-gray-100 p-4 shrink-0 hover:shadow-md transition cursor-pointer flex flex-col">
                            {/* Кольоровий фон з емодзі */}
                            <div className={`w-full h-[140px] ${item.bg} rounded-xl mb-4 flex items-center justify-center text-5xl`}>
                                {item.icon}
                            </div>

                            {/* Назва товару */}
                            <p className="text-[12px] text-gray-700 leading-snug line-clamp-2 mb-2 min-h-[32px]">
                                {item.name}
                            </p>

                            {/* Ціна (притиснута донизу) */}
                            <div className="mt-auto flex justify-between items-center pt-2">
                                <span className="text-[15px] font-bold text-gray-900">{item.price} грн</span>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* ДОДАНО: Компонент кошика (Drawer) */}
            <CartDrawer
                isOpen={isCartDrawerOpen}
                onClose={() => setIsCartDrawerOpen(false)}
            />
        </div>
    );
}