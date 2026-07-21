
import React from "react";
import FilterSidebar from "../components/FilterSidebar";
import SubcategoryChips from "../components/SubcategoryChips";
import BrandChips from "../components/BrandChips";
// Сюди ж в майбутньому варто імпортувати <Header />, <Footer /> та <ProductCard />

export default function SearchPage() {
    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 overflow-x-hidden min-h-screen">

            {/* ============ HEADER ============ */}
            {/* Твій код хедера. Згодом його теж краще винести в компонент <Header /> */}
            <header className="header-enter bg-[#f6f2fe] h-[52px] border-b border-gray-200 px-4 flex items-center shadow-sm sticky top-0 z-50">
                <div className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4">
                    {/* ... вміст хедера ... */}
                </div>
            </header>

            {/* ============ MAIN LAYOUT ============ */}
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start page-enter">

                {/* ====== SIDEBAR FILTERS ====== */}
                <aside className="sidebar-enter w-[220px] shrink-0 hidden lg:flex flex-col gap-2">
                    {/* Заголовок фільтрів */}
                    <div className="flex items-center justify-between bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-sm">
                        <span className="font-bold text-gray-900 text-[14px]">Фільтрувати</span>
                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h18M7 12h10M11 20h2" />
                        </svg>
                    </div>

                    {/* ТУТ ДОДАЄМО ТВІЙ КОМПОНЕНТ ФІЛЬТРІВ */}
                    <FilterSidebar />
                </aside>

                {/* ====== MAIN CONTENT ====== */}
                <div className="flex-1 min-w-0 flex flex-col gap-3">

                    {/* Breadcrumb (Хлібні крихти) */}
                    <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
                        <a href="/" className="hover:text-[#42b44d] transition-colors">Froggy Place</a>
                        <span>/</span>
                        <span className="text-gray-700 font-medium">Подушки</span>
                    </div>

                    {/* Title */}
                    <h1 className="text-[20px] font-bold text-gray-900">Подушки</h1>

                    {/* ТУТ ДОДАЄМО ТВОЇ ЧІПСИ */}
                    <SubcategoryChips />
                    <BrandChips />

                    {/* Sort bar (Сортування) */}
                    <div className="flex items-center justify-between mt-2">
                        <button className="flex items-center gap-1.5 text-[13px] text-gray-600 hover:text-[#42b44d] transition font-medium lg:hidden">
                            Фільтрувати
                        </button>
                        <div className="flex items-center gap-2 ml-auto">
                            <span className="text-[12px] text-gray-400 hidden md:block">Знайдено 1 247 товарів</span>
                            <select className="appearance-none bg-white border border-gray-200 rounded-xl px-3 py-1.5 pr-7 text-[12px] text-gray-600 outline-none focus:border-[#42b44d] shadow-sm">
                                <option>Сортувати: за популярністю</option>
                                <option>Спочатку дешевші</option>
                                <option>Спочатку дорожчі</option>
                            </select>
                        </div>
                    </div>

                    {/* ===== PRODUCT GRID ===== */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-2">
                        {/* Тут будуть картки твоїх товарів. 
                          Їх також варто перетворити на компонент <ProductCard product={item} />
                          і рендерити через .map()
                        */}
                    </div>

                    {/* Pagination */}
                    {/* ... код пагінації ... */}
                </div>
            </div>

            {/* ============ FOOTER ============ */}
            {/* Твій код футера. Згодом винеси в <Footer /> */}
            <div className="w-full h-[3px] bg-[#42b44d] mt-8"></div>
            <footer className="bg-white">
                {/* ... вміст футера ... */}
            </footer>
        </div>
    );
}