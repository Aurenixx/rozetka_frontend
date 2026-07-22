import { Link } from "react-router-dom";

export default function MobileMenu({ isOpen, onClose }) {
    return (
        <div className={`fixed inset-0 z-[100] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>

            {/* Темний фон (Overlay) */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"
                    }`}
            ></div>

            {/* Виїзна панель */}
            <div
                className={`fixed top-0 left-0 h-full w-[320px] bg-white z-[101] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Шапка меню з вашим логотипом */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-[#f6f2fe] shrink-0">
                    {/* Переконайтеся, що шлях до картинки починається з / */}
                    <img src="/img/Group 90.png" alt="Froggy Place Logo" className="h-9" />
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-700 p-1 text-lg"
                        aria-label="Закрити меню"
                    >
                        ✕
                    </button>
                </div>

                {/* Навігація */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-6">

                    {/* Інформація про компанію */}
                    <div>
                        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                            Інформація про компанію
                        </h3>
                        <ul className="space-y-1">
                            <li>
                                <Link to="/about" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">
                                    Про нас
                                </Link>
                            </li>
                            <li><Link to="/terms" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Умови використання сайту</Link></li>
                            <li><Link to="/vacancy" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Вакансії</Link></li>
                            <li><Link to="/contacts" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Контакти</Link></li>
                            <li><Link to="/faq" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Запитання та відповіді</Link></li>
                        </ul>
                    </div>

                    {/* Допомога */}
                    <div>
                        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                            Допомога
                        </h3>
                        <ul className="space-y-1">
                            <li><Link to="/delivery" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Доставка та оплата</Link></li>
                            <li><Link to="/credit" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Кредит та оплата частинами</Link></li>
                            <li><Link to="/warranty" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Гарантія</Link></li>
                            <li><Link to="/returns" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Повернення товару</Link></li>
                            <li><Link to="/service-centers" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Сервісні центри</Link></li>
                        </ul>
                    </div>

                    {/* Сервіси */}
                    <div>
                        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                            Сервіси
                        </h3>
                        <ul className="space-y-1">
                            <li><Link to="/bonus" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Бонусний рахунок Froggy</Link></li>
                            <li><Link to="/card" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Картка Froggy Place</Link></li>
                            <li><Link to="/gift-cards" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Подарункові сертифікати</Link></li>
                            <li><Link to="/exchange" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Froggy обмін</Link></li>
                        </ul>
                    </div>

                    {/* Партнерам */}
                    <div>
                        <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                            Партнерам
                        </h3>
                        <ul className="space-y-1">
                            <li><Link to="/corporate" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Корпоративним клієнтам</Link></li>
                            <li><Link to="/sell" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Продавати на Froggy Place</Link></li>
                            <li><Link to="/ads" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Реклама на сайті</Link></li>
                            <li><Link to="/cooperate" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Співпраця з нами</Link></li>
                            <li><Link to="/franchise" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Франчайзинг</Link></li>
                            <li><Link to="/rent" onClick={onClose} className="flex items-center px-3 py-2 text-xs font-medium text-gray-700 rounded-md hover:bg-purple-50 hover:text-[#8b5cf6] transition">Оренда приміщень</Link></li>
                        </ul>
                    </div>

                </nav>

                {/* Футер */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 text-center shrink-0">
                    <span className="text-[10px] text-gray-400">© 2026 FROGGYplace. Усі права захищені.</span>
                </div>
            </div>
        </div>
    );
}