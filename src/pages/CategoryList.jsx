import { Link, useSearchParams } from "react-router-dom";

const categories = [
    {
        name: "Електроніка",
        icon: (
            <>
                <rect x="2" y="5" width="20" height="11" rx="1.5" />
                <path d="M12 16v3M9 19h6" />
            </>
        )
    },
    {
        name: "Одяг та аксесуари",
        icon: <path d="M6 4h3a1 1 0 011 1v1a2 2 0 004 0V5a1 1 0 011-1h3a1 1 0 011 1v4a3 3 0 01-3 3h-1v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6H6a3 3 0 01-3-3V5a1 1 0 011-1z" />
    },
    {
        name: "Краса та догляд",
        icon: (
            <>
                <rect x="9" y="10" width="6" height="11" rx="1" />
                <path d="M10 10V6a2 2 0 014 0v4M10 14h4" />
                <path d="M7 21h10" strokeLinecap="round" />
            </>
        )
    },
    {
        name: "Дім та побут",
        icon: (
            <>
                <path d="M3 11a1 1 0 011-1h16a1 1 0 011 1v4a3 3 0 01-3 3H6a3 3 0 01-3-3v-4z" />
                <path d="M6 10V6a2 2 0 012-2h8a2 2 0 012 2v4" />
            </>
        )
    },
    {
        name: "Канцелярія",
        icon: (
            <>
                <rect x="6" y="3" width="14" height="18" rx="2" />
                <path d="M3 7h3M3 12h3M3 17h3" strokeLinecap="round" />
            </>
        )
    },
    {
        name: "Спорт",
        icon: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M6 6c3 3 3 9 0 12M18 6c-3 3-3 9 0 12" />
            </>
        )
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
        )
    }
];

export default function CategoryList() {
    const [searchParams] = useSearchParams();
    const currentCategory = searchParams.get("category");

    return (
        <ul className="flex flex-col gap-0.5">
            {categories.map((cat, index) => {
                const isActive = currentCategory === cat.name;

                return (
                    <li key={index}>
                        <Link
                            to={`/?category=${encodeURIComponent(cat.name)}`}
                            className={`flex items-center justify-between px-2.5 py-2.5 rounded-xl text-[13px] font-medium transition group ${isActive
                                ? "bg-purple-50 text-purple-600"
                                : "text-gray-700 hover:bg-gray-50 hover:text-purple-600"
                                }`}
                        >
                            <div className="flex items-center gap-3.5">
                                <svg
                                    className={`w-5 h-5 transition ${isActive ? "text-purple-600" : "text-gray-800 group-hover:text-purple-600"}`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.3"
                                    viewBox="0 0 24 24"
                                >
                                    {cat.icon}
                                </svg>
                                <span>{cat.name}</span>
                            </div>
                            <svg
                                className={`w-3 h-3 transition ${isActive ? "text-purple-600" : "text-gray-400 group-hover:text-purple-600"}`}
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
    );
}