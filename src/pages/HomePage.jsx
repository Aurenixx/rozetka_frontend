// src/pages/HomePage.jsx
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import useProductStore from "../stores/productStore";
import ProductCard from "../components/ProductCard";
import CategoryList from "../components/CategoryList";
import ChatWidget from "../components/ChatWidget"; // Імпортуємо віджет чату

export default function HomePage() {
    const { items, isLoading, fetchProducts } = useProductStore();
    const [searchParams] = useSearchParams();

    // Читаємо категорію з URL
    const categoryQuery = searchParams.get("category");

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Фільтруємо товари, якщо вибрана категорія
    const filteredItems = categoryQuery
        ? items.filter(item => item.categoryName === categoryQuery)
        : items;

    return (
        <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start relative">

            {/* Спеціальний компонент зі списком категорій */}
            <CategoryList />

            <div className="flex-1 min-w-0 flex flex-col items-center gap-3">

                {/* BANNER */}
                <div className="relative w-full group">
                    <button className="absolute left-[-14px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-md hover:bg-gray-50 transition z-20">
                        <svg className="w-3.5 h-3.5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="w-full h-[200px] rounded-xl border border-[#d6ccf2] overflow-hidden relative"
                        style={{ background: "linear-gradient(110deg, #dbd1f6 0%, #c8bbf1 45%, #b9a8ec 100%)" }}>
                        <div className="absolute top-6 left-[18%] text-2xl rotate-12 opacity-90">🏷️</div>
                        <div className="absolute top-10 left-[26%] text-xl -rotate-6 opacity-80">🏷️</div>
                        <div className="absolute top-4 left-[34%] text-lg rotate-12 opacity-70">⚡</div>
                        <div className="absolute left-10 bottom-0 text-[120px] leading-none select-none"
                            style={{ filter: "drop-shadow(-2px 6px 10px rgba(0,0,0,0.15))" }}>🐸</div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10">
                            <h2 className="text-[26px] font-black text-[#1a103c] uppercase tracking-wide leading-tight">Гарячі пропозиції!</h2>
                            <h2 className="text-[32px] font-black text-[#1a103c] uppercase tracking-wider leading-none mt-1">Лови знижки!</h2>
                        </div>

                        <div className="absolute right-8 bottom-4 top-10 flex items-end gap-6 opacity-25 text-[#4e3a8a] pointer-events-none">
                            <svg className="w-10 h-12" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                <circle cx="12" cy="6" r="3" />
                                <rect x="9" y="10" width="6" height="11" rx="1" />
                            </svg>
                            <svg className="w-12 h-14" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                                <rect x="4" y="3" width="16" height="18" rx="2" />
                            </svg>
                        </div>
                    </div>

                    <button className="absolute right-[-14px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-md hover:bg-gray-50 transition z-20">
                        <svg className="w-3.5 h-3.5 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                {/* Pagination dots */}
                <div className="flex items-center gap-1 select-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-black cursor-pointer"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition"></span>
                </div>

                {/* PRODUCT SECTION */}
                <section className="w-full">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-base font-bold text-gray-900">
                            {categoryQuery ? `Категорія: ${categoryQuery}` : "Каталог товарів"}
                        </h2>
                    </div>

                    <div className="relative">
                        {isLoading ? (
                            <h2 className="text-gray-500 py-10 text-center">Завантаження...</h2>
                        ) : filteredItems.length === 0 ? (
                            <h2 className="text-gray-500 py-10 text-center">У цій категорії поки немає товарів.</h2>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                {filteredItems.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Show more */}
                {filteredItems.length > 0 && (
                    <div className="w-full flex justify-center py-4">
                        <button className="bg-white border border-gray-200 text-gray-600 hover:border-[#42b44d] hover:text-[#42b44d] px-8 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
                            Показати ще
                        </button>
                    </div>
                )}

                {/* ABOUT COMPANY BLOCK */}
                <div className="w-full pt-2 pb-6 text-[13px] text-gray-600 leading-relaxed">
                    <p>
                        <span className="font-extrabold text-gray-900 tracking-wide">FROGGY PLACE</span>
                        — твій надійний та сучасний онлайн-маркетплейс в Україні. Ми створили простір, де втілюються
                        маленькі бажання та грандіозні плани мільйонів покупців і підприємців...
                    </p>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-[#42b44d] font-medium mt-2 transition-colors">
                        Читати повністю
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

            </div>

            {/* ПЛАВАЮЧИЙ ВІДЖЕТ ЧАТУ */}
            <ChatWidget />
        </div>
    );
}