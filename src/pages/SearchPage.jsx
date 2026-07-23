import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import useProductStore from "../stores/productStore";
import FilterSidebar from "../components/FilterSidebar";
import SubcategoryChips from "../components/SubcategoryChips";
import BrandChips from "../components/BrandChips";
import ProductCard from "../components/ProductCard";

export default function SearchPage() {
    // 1. Читаємо пошуковий запит з URL (передається з Header)
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get("query") || "";

    // 2. Дістаємо товари та метод завантаження зі стору Zustand
    const { items, fetchProducts, isLoading } = useProductStore();

    // Виводимо в консоль для перевірки, що саме прийшло з бази (чи є там Name і Price)
    console.log("Товари з бази (перевірка регістру):", items);

    // 3. Стейт для бічних фільтрів
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedBrand, setSelectedBrand] = useState("all");
    const [sortOption, setSortOption] = useState("popular");

    // Встановлюємо дефолтний діапазон ціни (максимум 200 000, щоб дорогі товари не пропадали)
    const [priceRange, setPriceRange] = useState({ min: 0, max: 200000 });

    // 4. Робимо запит на бекенд при завантаженні сторінки
    // Викликаємо БЕЗ параметрів, щоб завантажити всі товари, а фільтрувати будемо локально
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // 5. Локальна фільтрація та сортування завантажених товарів
    const filteredProducts = useMemo(() => {
        // Якщо товарів ще немає, повертаємо порожній масив
        if (!items || items.length === 0) return [];

        return items.filter(product => {
            // УНІВЕРСАЛЬНЕ ЧИТАННЯ ДАНИХ:
            // C# може повертати поля з великої літери (Name, Price). Ми читаємо обидва варіанти.
            const pName = product.name || product.Name || "";
            const pPrice = product.price || product.Price || 0;
            const pCategory = product.categoryId || product.CategoryId;
            const pBrand = product.brand || product.Brand;

            // Фільтр пошуку (шукаємо без урахування регістру)
            const matchesSearch = searchQuery
                ? pName.toLowerCase().includes(searchQuery.toLowerCase().trim())
                : true;

            // Фільтр категорій
            const matchesCategory = selectedCategory === "all" || pCategory === selectedCategory;

            // Фільтр брендів
            const matchesBrand = selectedBrand === "all" || pBrand === selectedBrand;

            // Фільтр ціни (перевіряємо, чи ціна товару входить у діапазон повзунка)
            const matchesPrice = pPrice >= priceRange.min && pPrice <= priceRange.max;

            return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
        }).sort((a, b) => {
            const priceA = a.price || a.Price || 0;
            const priceB = b.price || b.Price || 0;

            if (sortOption === "cheap") return priceA - priceB;
            if (sortOption === "expensive") return priceB - priceA;
            return 0;
        });
    }, [items, searchQuery, selectedCategory, selectedBrand, priceRange, sortOption]);

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 overflow-x-hidden min-h-screen">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start page-enter">

                {/* ====== SIDEBAR FILTERS ====== */}
                <aside className="sidebar-enter w-[220px] shrink-0 hidden lg:flex flex-col gap-2">
                    <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-sm">
                        <span className="font-bold text-gray-900 text-[14px]">Фільтрувати</span>
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h18M7 12h10M11 20h2" />
                        </svg>
                    </div>

                    {/* Передаємо пропси у сайдбар для управління повзунком ціни */}
                    <FilterSidebar
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                    />
                </aside>

                {/* ====== MAIN CONTENT ====== */}
                <div className="flex-1 min-w-0 flex flex-col gap-3">

                    {/* Хлібні крихти */}
                    <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
                        <a href="/" className="hover:text-[#42b44d] transition-colors">Froggy Place</a>
                        <span>/</span>
                        <span className="text-gray-700 font-medium">
                            {searchQuery ? `Пошук: "${searchQuery}"` : "Каталог товарів"}
                        </span>
                    </div>

                    {/* Заголовок */}
                    <h1 className="text-[20px] font-bold text-gray-900">
                        {searchQuery ? `Результати пошуку "${searchQuery}"` : "Каталог товарів"}
                    </h1>

                    {/* Чіпси відображаємо, тільки якщо ми в загальному каталозі, а не в результатах пошуку */}
                    {!searchQuery && (
                        <>
                            <SubcategoryChips setSelectedCategory={setSelectedCategory} />
                            <BrandChips selectedBrand={selectedBrand} setSelectedBrand={setSelectedBrand} />
                        </>
                    )}

                    {/* Сортування та лічильник */}
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-[12px] text-gray-400">
                            {isLoading ? "Завантаження..." : `Знайдено ${filteredProducts.length} товарів`}
                        </span>
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="appearance-none bg-white border border-gray-200 rounded-xl px-3 py-1.5 pr-7 text-[12px] text-gray-600 outline-none focus:border-[#42b44d] shadow-sm cursor-pointer"
                        >
                            <option value="popular">Сортувати: за популярністю</option>
                            <option value="cheap">Спочатку дешевші</option>
                            <option value="expensive">Спочатку дорожчі</option>
                        </select>
                    </div>

                    {/* Сітка товарів */}
                    {isLoading ? (
                        <div className="py-12 flex justify-center">
                            <span className="text-gray-500 font-medium">Шукаємо товари у базі...</span>
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-2">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id || product.Id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm mt-2">
                            <p className="text-gray-600 font-medium text-base">За вашим запитом нічого не знайдено</p>
                            <p className="text-gray-400 text-xs mt-1">Спробуйте змінити параметри ціни або пошуковий запит</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}