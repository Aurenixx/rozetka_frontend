import { useState } from "react";

// Допоміжний компонент для кожного фільтру
const AccordionItem = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="filter-item border-b border-gray-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition"
            >
                <span className="text-[13px] font-medium text-gray-700">{title}</span>
                <svg
                    className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-250 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out px-4 ${isOpen ? 'max-h-[300px] opacity-100 pb-3' : 'max-h-0 opacity-0 pb-0'}`}
            >
                {children}
            </div>
        </div>
    );
};

export default function FilterSidebar() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <AccordionItem title="Продавець">
                <div className="space-y-2">
                    {['MirSon', 'SoftDreams', 'HighFoam', 'IDEA'].map(brand => (
                        <label key={brand} className="flex items-center gap-2 text-[12px] text-gray-600 cursor-pointer">
                            <input type="checkbox" className="accent-[#42b44d]" /> {brand}
                        </label>
                    ))}
                </div>
            </AccordionItem>

            <AccordionItem title="Ціна" defaultOpen={true}>
                <div className="flex gap-2 mb-2">
                    <input type="number" defaultValue="100" className="w-full border border-gray-200 rounded-lg px-2 py-1 text-[11px] focus:outline-none focus:border-[#42b44d] transition" />
                    <input type="number" defaultValue="5000" className="w-full border border-gray-200 rounded-lg px-2 py-1 text-[11px] focus:outline-none focus:border-[#42b44d] transition" />
                </div>
                <input type="range" min="0" max="10000" defaultValue="5000" className="w-full h-1.5 accent-[#42b44d]" />
            </AccordionItem>

            <AccordionItem title="Розмір">
                <div className="flex flex-wrap gap-1.5">
                    {['40×40', '50×50', '50×70', '70×70'].map(size => (
                        <button key={size} className="text-[11px] border border-gray-200 rounded-md px-2 py-0.5 hover:border-[#42b44d] hover:text-[#42b44d] transition">
                            {size}
                        </button>
                    ))}
                </div>
            </AccordionItem>

            {/* Додай інші фільтри за аналогією (Колір, Форма тощо) */}

        </div>
    );
}