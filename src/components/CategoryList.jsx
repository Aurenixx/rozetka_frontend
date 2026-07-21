import { Link, useSearchParams } from "react-router-dom";

export default function CategorySidebar() {
    const [searchParams] = useSearchParams();
    const currentCategory = searchParams.get("category");

    // Масив категорій з відповідними іконками з вашого дизайну
    const categories = [
        {
            name: "Електроніка",
            icon: (
                <>
                    <rect x="2" y="5" width="20" height="11" rx="1.5" />
                    <path d="M12 16v3M9 19h6" />
                </>
            ),
        },
        {
            name: "Одяг та аксесуари",
            icon: (
                <path d="M6 4h3a1 1 0 011 1v1a2 2 0 004 0V5a1 1 0 011-1h3a1 1 0 011 1v4a3 3 0 01-3 3h-1v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6H6a3 3 0 01-3-3V5a1 1 0 011-1z" />
            ),
        },
        {
            name: "Краса та догляд",
            icon: (
                <>
                    <rect x="9" y="10" width="6" height="11" rx="1" />
                    <path d="M10 10V6a2 2 0 014 0v4M10 14h4" />
                    <path d="M7 21h10" strokeLinecap="round" />
                </>
            ),
        },
        {
            name: "Дім та побут",
            icon: (
                <>
                    <path d="M3 11a1 1 0 011-1h16a1 1 0 011 1v4a3 3 0 01-3 3H6a3 3 0 01-3-3v-4z" />
                    <path d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4" />
                </>
            ),
        },
        {
            name: "Канцелярія",
            icon: (
                <>
                    <rect x="6" y="3" width="14" height="18" rx="2" />
                    <path d="M3 7h3M3 12h3M3 17h3" strokeLinecap="round" />
                </>
            ),
        },
        {
            name: "Спорт",
            icon: (
                <>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M6 6c3 3 3 9 0 12M18 6c-3 3-3 9 0 12" />
                </>
            ),
        },
        {
            name: "Іграшки",
            icon: (
                <>
                    <circle cx="12" cy="7" r="2.5" />
                    <path d="M9 13.5a2.5 2.5 0 015 0v3.5H9v-3.5z" />
                    <circle cx="7.5" cy="12.5" r="1" />
                    <circle cx="16.5" cy="12.5" r="1" />
                </>
            ),
        },
        {
            name: "Продукти",
            icon: (
                <>
                    <path d="M12 20a6 6 0 01-6-6c0-3.5 2.5-6 6-6s6 2.5 6 6a6 6 0 01-6 6z" />
                    <path d="M12 8V4M12 5c1.5 0 2.5-1 2.5-1" strokeLinecap="round" />
                </>
            ),
        },
        {
            name: "Автотовари",
            icon: (
                <>
                    <path d="M3 11h18v4H3v-4zM5 11V8a2 2 0 012-2h10a2 2 0 012 2v3" />
                    <circle cx="7" cy="17" r="1.5" />
                    <circle cx="17" cy="17" r="1.5" />
                </>
            ),
        },
        {
            name: "Зоотовари",
            icon: (
                <path d="M12 21s-7-4.35-9.5-8.5C.7 9 2.2 5.5 5.6 5c2-.3 3.5.7 4.4 2 .9-1.3 2.4-2.3 4.4-2 3.4.5 4.9 4 3.1 7.5C19 16.65 12 21 12 21z" />
            ),
        },
        {
            name: "Акції",
            icon: (
                <>
                    <path d="M20.59 13.41L12 22l-8.59-8.59A2 2 0 013 12V6a3 3 0 013-3h6a2 2 0 011.41.59l7.18 7.18a2 2 0 010 2.83z" />
                    <circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" />
                </>
            ),
        },
        {
            name: "Інше",
            icon: (
                <>
                    <circle cx="6" cy="12" r="1.5" />
                    <circle cx="12" cy="12" r="1.5" />
                    <circle cx="18" cy="12" r="1.5" />
                </>
            ),
        },
    ];

    return (
        <aside className="w-[242px] bg-white rounded-2xl border border-gray-100 p-3 shadow-sm select-none shrink-0 hidden lg:block">
            <ul className="flex flex-col gap-0.5">
                {/* Кнопка "Усі товари" (скидання фільтру) */}
                <li>
                    <Link
                        to="/"
                        className={`flex items-center justify-between px-2.5 py-2.5 rounded-xl text-[13px] font-medium transition group ${!currentCategory
                                ? "bg-gray-50 text-purple-600"
                                : "text-gray-700 hover:bg-gray-50 hover:text-purple-600"
                            }`}
                    >
                        <div className="flex items-center gap-3.5">
                            <svg
                                className={`w-5 h-5 transition ${!currentCategory
                                        ? "text-purple-600"
                                        : "text-gray-800 group-hover:text-purple-600"
                                    }`}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <span>Усі товари</span>
                        </div>
                        <svg
                            className={`w-3 h-3 transition ${!currentCategory ? "text-purple-600" : "text-gray-400 group-hover:text-purple-600"
                                }`}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                        >
                            <path d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </li>

                {/* Список категорій */}
                {categories.map((category) => {
                    const isActive = currentCategory === category.name;

                    return (
                        <li key={category.name}>
                            <Link
                                to={`/?category=${encodeURIComponent(category.name)}`}
                                className={`flex items-center justify-between px-2.5 py-2.5 rounded-xl text-[13px] font-medium transition group ${isActive
                                        ? "bg-gray-50 text-purple-600"
                                        : "text-gray-700 hover:bg-gray-50 hover:text-purple-600"
                                    }`}
                            >
                                <div className="flex items-center gap-3.5">
                                    <svg
                                        className={`w-5 h-5 transition ${isActive
                                                ? "text-purple-600"
                                                : "text-gray-800 group-hover:text-purple-600"
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.3"
                                        viewBox="0 0 24 24"
                                    >
                                        {category.icon}
                                    </svg>
                                    <span>{category.name}</span>
                                </div>
                                <svg
                                    className={`w-3 h-3 transition ${isActive ? "text-purple-600" : "text-gray-400 group-hover:text-purple-600"
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
}