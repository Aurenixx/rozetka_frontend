import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import useProductStore from "../stores/productStore";
import ProductCard from "../components/ProductCard"; // Твій існуючий компонент картки
import FilterSidebar from "../components/FilterSidebar";
import SubcategoryChips from "../components/SubcategoryChips";
import BrandChips from "../components/BrandChips";

export default function CatalogPage() {
    const { items, isLoading, fetchProducts } = useProductStore();
    const [searchParams] = useSearchParams();

    // Читаємо категорію чи пошуковий запит з URL
    const categoryQuery = searchParams.get("category") || "Подушки"; // Дефолтне значення для прикладу

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Фільтруємо товари (спрощена логіка)
    const filteredItems = items.filter(item => item.categoryName === categoryQuery || !searchParams.get("category"));

    return (
        <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start page-enter">

            {/* ====== SIDEBAR FILTERS ====== */}
            <aside className="sidebar-enter w-[220px] shrink-0 hidden lg:flex flex-col gap-2">
                <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-sm">
                    <span className="font-bold text-gray-900 text-[14px]">Фільтрувати</span>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h18M7 12h10M11 20h2" />
                    </svg>
                </div>
                <FilterSidebar />
            </aside>

            {/* ====== MAIN CONTENT ====== */}
            <div className="flex-1 min-w-0 flex flex-col gap-3">

                {/* Breadcrumb */}
                <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
                    <Link to="/" className="hover:text-[#42b44d] transition-colors">Froggy Place</Link>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    <Link to="/catalog" className="hover:text-[#42b44d] transition-colors">Каталог</Link>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    <span className="text-gray-700 font-medium">{categoryQuery}</span>
                </div>

                {/* Title */}
                <h1 className="text-[20px] font-bold text-gray-900">{categoryQuery}</h1>

                {/* Subcategory & Brand chips */}
                <SubcategoryChips />
                <BrandChips />

                {/* Sort bar */}
                <div className="flex items-center justify-between">
                    <button className="flex items-center gap-1.5 text-[13px] text-gray-600 hover:text-[#42b44d] transition font-medium lg:hidden">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h18M7 12h10M11 20h2" /></svg>
                        Фільтрувати
                    </button>
                    <div className="flex items-center gap-2 ml-auto">
                        <span className="text-[12px] text-gray-400 hidden md:block">Знайдено {filteredItems.length} товарів</span>
                        <div className="relative">
                            <select className="appearance-none bg-white border border-gray-200 rounded-xl px-3 py-1.5 pr-7 text-[12px] text-gray-600 focus:outline-none focus:border-[#42b44d] transition cursor-pointer shadow-sm">
                                <option>Сортувати: за популярністю</option>
                                <option>Спочатку дешевші</option>
                                <option>Спочатку дорожчі</option>
                                <option>За рейтингом</option>
                                <option>Новинки</option>
                            </select>
                            <svg className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                </div>

                {/* ===== PRODUCT GRID ===== */}
                {isLoading ? (
                    <div className="py-20 text-center text-gray-500">Завантаження...</div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {filteredItems.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {/* Show more & Pagination (Спрощено для прикладу) */}
                {filteredItems.length > 0 && (
                    <>
                        <div className="flex justify-center py-4">
                            <button className="bg-white border border-gray-200 text-gray-600 hover:border-[#42b44d] hover:text-[#42b44d] px-10 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm">
                                Показати ще
                            </button>
                        </div>
                        <div className="flex items-center justify-center gap-1.5 pb-6">
                            {/* Кнопки пагінації */}
                            <button className="w-8 h-8 rounded-lg bg-[#42b44d] text-white text-[13px] font-bold shadow-sm">1</button>
                            <button className="w-8 h-8 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-[#42b44d] hover:text-[#42b44d] transition text-[13px]">2</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}