import { useState } from "react";

export default function BrandChips() {
    // Стан для зберігання вибраного бренду
    const [activeBrand, setActiveBrand] = useState("SleepINN");

    // Масив брендів для зручного рендеру
    const brands = [
        { name: "SleepINN", colorClass: "text-gray-600" },
        { name: "DREAMSILK", colorClass: "text-gray-500" },
        { name: "MirSon", colorClass: "text-gray-500" },
        { name: "SOFTLINES", colorClass: "text-blue-700" },
        { name: "HighFoam", colorClass: "text-gray-500" },
        { name: "SilkWave", colorClass: "text-gray-500" },
    ];

    return (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {brands.map((brand) => {
                const isActive = activeBrand === brand.name;

                return (
                    <button
                        key={brand.name}
                        onClick={() => setActiveBrand(brand.name)}
                        className={`brand-chip rounded-xl px-4 py-1.5 shrink-0 transition-all duration-150
                            ${isActive
                                ? 'border-2 border-[#42b44d] bg-[#eafbef] shadow-sm'
                                : 'border border-gray-200 bg-white hover:border-[#42b44d]'
                            }`
                        }
                    >
                        <div className={`flex items-center justify-center text-[10px] font-bold min-w-[64px] h-6 ${brand.colorClass}`}>
                            {brand.name}
                        </div>
                    </button>
                );
            })}

            {/* Кнопка "Показати всі/Більше" */}
            <button className="flex items-center justify-center w-10 h-9 bg-white border border-gray-200 rounded-xl hover:border-[#42b44d] hover:text-[#42b44d] transition shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );
}