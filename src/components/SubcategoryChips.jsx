import { useState } from "react";

export default function SubcategoryChips() {
    const [activeChip, setActiveChip] = useState("Декоративні");

    const categories = [
        { name: "Декоративні", icon: "🟤" },
        { name: "Для сну", icon: "💤" },
        { name: "Ортопедичні", icon: "🦴" },
        { name: "Для дизайну", icon: "🎨" },
        { name: "На стілець", icon: "🛋️" },
        { name: "Анатомічні", icon: "🧠" },
    ];

    return (
        <div className="relative">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {categories.map((cat) => {
                    const isActive = activeChip === cat.name;
                    return (
                        <button
                            key={cat.name}
                            onClick={() => setActiveChip(cat.name)}
                            className={`flex flex-col items-center gap-1 rounded-xl px-3 py-2 shrink-0 text-[11px] min-w-[70px] transition-all duration-150
                                ${isActive
                                    ? 'border border-[#42b44d] bg-[#eafbef] text-[#1f7a33] font-semibold'
                                    : 'border border-gray-200 bg-white text-gray-600 hover:border-[#42b44d] hover:text-[#42b44d]'
                                }`
                            }
                        >
                            <span className="text-xl">{cat.icon}</span> {cat.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}