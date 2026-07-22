// src/pages/ProductDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useProductStore from "../stores/productStore";
import useCartStore from "../stores/cartStore";
import useReviewStore from "../stores/reviewStore";
import useAuthStore from "../stores/authStore";
import CartDrawer from "../components/CartDrawer";

const StarIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
);

const StarOutlineIcon = ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
);

export default function ProductDetailPage() {
    const { id } = useParams();

    const { selectedProduct, isLoading: productLoading, fetchProductById } = useProductStore();
    const { addToCart } = useCartStore();
    const { reviews, isLoading: reviewsLoading, fetchReviewsByProductId, addReview } = useReviewStore();
    const { customer } = useAuthStore();

    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState("Рожевий");
    const [selectedSize, setSelectedSize] = useState("40×40");
    const [activeTab, setActiveTab] = useState("tab-desc");
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState("");

    useEffect(() => {
        if (id) {
            fetchProductById(id);
            fetchReviewsByProductId(id);
        }
    }, [id, fetchProductById, fetchReviewsByProductId]);

    // ВИПРАВЛЕНО: Логіка відправки відгуку
    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!reviewText.trim()) return;

        // Беремо ім'я користувача або "Admin"
        const currentUserName = customer?.firstName || "Admin";

        // Відправляємо у стор
        const success = await addReview(id, currentUserName, rating, reviewText);
        if (success) {
            setReviewText("");
            setRating(5);
            // Одразу оновлюємо список відгуків з бекенду
            fetchReviewsByProductId(id);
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
        setIsCartDrawerOpen(true);
    };

    // Підрахунок рейтингу
    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0
        ? (reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews).toFixed(1)
        : "0.0";

    const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
            ratingCounts[Math.floor(review.rating)]++;
        }
    });

    const dynamicRatingBars = [5, 4, 3, 2, 1].map(stars => {
        const count = ratingCounts[stars];
        const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
        return { stars, count, percent };
    });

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
                <div className="flex gap-3 h-full max-h-[500px]">
                    <div className="flex flex-col gap-2 w-[72px] shrink-0 overflow-y-auto">
                        <button className="thumb-btn w-[72px] h-[72px] rounded-xl border-2 border-[#42b44d] bg-gray-50 flex items-center justify-center p-1 active">
                            {selectedProduct.mainImageUrl ? (
                                <img src={selectedProduct.mainImageUrl} alt="thumb" className="w-full h-full object-contain rounded-lg" />
                            ) : (
                                <span className="text-3xl">{selectedProduct.emoji || "📦"}</span>
                            )}
                        </button>
                    </div>
                    <div className="flex-1 rounded-2xl bg-white flex items-center justify-center relative border border-gray-100 overflow-hidden">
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

                <div className="flex flex-col gap-4">
                    <div>
                        <p className="text-[12px] text-gray-400 mb-1">{selectedProduct.brand} • Артикул: {selectedProduct.id || "N/A"}</p>
                        <h1 className="text-[22px] font-bold text-gray-900 leading-snug">{selectedProduct.name}</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <div className="flex gap-0.5 text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    i < Math.round(averageRating)
                                        ? <StarIcon key={i} className="w-3.5 h-3.5" />
                                        : <StarOutlineIcon key={i} className="w-3.5 h-3.5 text-gray-300" />
                                ))}
                            </div>
                            <span className="text-[13px] font-semibold text-gray-700">{averageRating > 0 ? averageRating : ""}</span>
                        </div>
                        <button className="text-[12px] text-[#42b44d] hover:underline" onClick={() => setActiveTab('tab-reviews')}>({totalReviews} відгуків)</button>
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
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8">
                <div className="flex border-b border-gray-100 px-6 select-none">
                    <button onClick={() => setActiveTab('tab-desc')} className={`text-[13px] py-4 pr-6 border-b-2 transition ${activeTab === 'tab-desc' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Опис</button>
                    <button onClick={() => setActiveTab('tab-specs')} className={`text-[13px] py-4 px-6 border-b-2 transition ${activeTab === 'tab-specs' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Характеристики</button>
                    <button onClick={() => setActiveTab('tab-reviews')} className={`text-[13px] py-4 px-6 border-b-2 transition ${activeTab === 'tab-reviews' ? 'font-semibold text-gray-900 border-[#42b44d]' : 'font-medium text-gray-400 border-transparent hover:text-gray-700'}`}>Відгуки ({totalReviews})</button>
                </div>

                {activeTab === 'tab-desc' && (
                    <div className="px-6 py-5 text-[13px] text-gray-600 leading-relaxed space-y-3">
                        <p>{selectedProduct.description}</p>
                    </div>
                )}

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

                {activeTab === 'tab-reviews' && (
                    <div className="px-6 py-8">
                        <div className="flex flex-col md:flex-row gap-8 md:gap-12 mb-10 items-center md:items-start">
                            <div className="flex flex-col items-center justify-center min-w-[120px] shrink-0">
                                <span className="text-[52px] font-bold text-gray-900 leading-none mb-1 tracking-tight">
                                    {averageRating}
                                </span>
                                <div className="flex gap-0.5 text-[#ffc107] mb-2">
                                    {[...Array(5)].map((_, i) => (
                                        i < Math.round(averageRating)
                                            ? <StarIcon key={i} className="w-4 h-4" />
                                            : <StarOutlineIcon key={i} className="w-4 h-4 text-gray-300" />
                                    ))}
                                </div>
                                <span className="text-[13px] text-gray-400">{totalReviews} відгуків</span>
                            </div>

                            <div className="flex-1 w-full flex flex-col gap-2.5 pt-1">
                                {dynamicRatingBars.map((row) => (
                                    <div key={row.stars} className="flex items-center gap-4 text-[13px] text-gray-500">
                                        <span className="w-2 font-medium">{row.stars}</span>
                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#ffc107] rounded-full transition-all duration-500"
                                                style={{ width: `${row.percent}%` }}
                                            ></div>
                                        </div>
                                        <span className="w-5 text-right text-gray-400">{row.count}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {customer ? (
                            <form onSubmit={handleReviewSubmit} className="bg-[#f9fafb] rounded-2xl p-6 mb-10 border border-gray-100">
                                <h3 className="text-[16px] font-bold text-gray-900 mb-4">Залишити відгук</h3>
                                <div className="mb-4">
                                    <label className="block text-[13px] font-medium text-gray-600 mb-2">Ваша оцінка</label>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className={`p-1 transition-colors ${star <= rating ? 'text-[#ffc107]' : 'text-gray-300 hover:text-[#ffc107]'}`}
                                            >
                                                {star <= rating ? <StarIcon className="w-6 h-6" /> : <StarOutlineIcon className="w-6 h-6" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="mb-5">
                                    <label className="block text-[13px] font-medium text-gray-600 mb-2">Ваші враження</label>
                                    <textarea
                                        value={reviewText}
                                        onChange={(e) => setReviewText(e.target.value)}
                                        placeholder="Напишіть ваші враження про товар..."
                                        rows="3"
                                        className="w-full bg-white border border-gray-200 rounded-xl p-3 text-[14px] text-gray-800 focus:outline-none focus:border-[#42b44d] focus:ring-1 focus:ring-[#42b44d] transition-all resize-none"
                                        required
                                    />
                                </div>
                                <button type="submit" className="bg-[#42b44d] text-white px-6 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#39a343] transition shadow-sm active:scale-[0.98]">
                                    Відправити відгук
                                </button>
                            </form>
                        ) : (
                            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 mb-10 text-[13px] text-orange-800">
                                Будь ласка, <Link to="/login" className="font-bold underline hover:text-orange-900">увійдіть</Link>, щоб залишити відгук.
                            </div>
                        )}

                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 text-[18px] mb-5">Відгуки покупців</h3>
                            {reviewsLoading ? (
                                <p className="text-[13px] text-gray-500">Завантаження відгуків...</p>
                            ) : reviews.length === 0 ? (
                                <p className="text-[13px] text-gray-500">Ще немає відгуків. Будьте першим!</p>
                            ) : (
                                <div className="grid gap-4">
                                    {reviews.map((review) => {
                                        // ВИПРАВЛЕНО: Якщо імені з бекенду немає, підставляємо "Гість"
                                        const authorName = review.author || "Гість";

                                        return (
                                            <div key={review.id} className="bg-[#f9fafb] rounded-2xl p-5 md:p-6 border border-gray-50 transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)]">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-[#42b44d] rounded-full flex items-center justify-center text-white text-[13px] font-bold select-none uppercase">
                                                            {authorName.charAt(0)}
                                                        </div>
                                                        <span className="font-semibold text-gray-900 text-[14px]">{authorName}</span>
                                                    </div>
                                                    <div className="flex gap-0.5 text-[#ffc107]">
                                                        {[...Array(5)].map((_, i) => (
                                                            i < review.rating ? <StarIcon key={i} className="w-3.5 h-3.5" /> : <StarOutlineIcon key={i} className="w-3.5 h-3.5 text-gray-300" />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-[14px] text-gray-700 leading-relaxed mb-1">
                                                    {review.comment}
                                                </p>
                                            </div>
                                        )
                                    })}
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
                            <div className={`w-full h-[140px] ${item.bg} rounded-xl mb-4 flex items-center justify-center text-5xl`}>
                                {item.icon}
                            </div>
                            <p className="text-[12px] text-gray-700 leading-snug line-clamp-2 mb-2 min-h-[32px]">
                                {item.name}
                            </p>
                            <div className="mt-auto flex justify-between items-center pt-2">
                                <span className="text-[15px] font-bold text-gray-900">{item.price} грн</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />
        </div>
    );
}