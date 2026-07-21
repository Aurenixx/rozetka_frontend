import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <>
            {/* Зелена лінія-розділювач (Прибрано mt-10) */}
            <div className="w-full h-[2px] bg-[#42b44d]"></div>

            {/* Основний блок Footer */}
            <footer className="bg-white">
                <div className="max-w-[1320px] mx-auto px-4 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

                        {/* Логотип та соцмережі */}
                        <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
                            <Link to="/" className="flex items-center gap-2">
                                <div className="w-9 h-9 bg-[#eafbef] rounded-full flex items-center justify-center text-xl">🐸</div>
                                <span className="text-[15px] leading-tight font-extrabold text-[#2bb35a]">
                                    froggy<br /><span className="text-gray-800 font-bold -mt-1 block text-[15px]">place</span>
                                </span>
                            </Link>

                            <div>
                                <p className="text-xs font-semibold text-gray-700 mb-2">Ми в соціальних мережах</p>
                                <div className="flex gap-2.5 text-gray-500">
                                    <a href="#" className="hover:text-[#42b44d] transition-colors">
                                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.5" fill="currentColor" stroke="none" /></svg>
                                    </a>
                                    <a href="#" className="hover:text-[#42b44d] transition-colors">
                                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M17 2H7a5 5 0 00-5 5v10a5 5 0 005 5h6.5L20 17.5V7a5 5 0 00-5-5z" /><path d="M7 8l4 2.6L15 8" /></svg>
                                    </a>
                                    <a href="#" className="hover:text-[#42b44d] transition-colors">
                                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M21 4L3 11.5l6 2.2M21 4l-3.2 16-7.8-6.3M21 4L9.8 13.7M9.8 13.7V19l3-2.7" /></svg>
                                    </a>
                                    <a href="#" className="hover:text-[#42b44d] transition-colors">
                                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M14 9V6a2 2 0 012-2h2V1h-3a4 4 0 00-4 4v4H8v3h3v9h3v-9h3l1-3h-4z" /></svg>
                                    </a>
                                    <a href="#" className="hover:text-[#42b44d] transition-colors">
                                        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path d="M16 8a4 4 0 01-4-4M16 8a4 4 0 004 4v4a8 8 0 01-8-8" /><rect x="4" y="10" width="8" height="10" rx="3" /><path d="M16 4v12" /></svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Інформація про компанію */}
                        <div>
                            <h4 className="font-bold text-gray-900 text-[13px] mb-3">Інформація про компанію</h4>
                            <ul className="space-y-3 text-[13px] text-gray-500">
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Про нас</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Вакансії</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Контакти</Link></li>
                            </ul>
                        </div>

                        {/* Допомога */}
                        <div>
                            <h4 className="font-bold text-gray-900 text-[13px] mb-3">Допомога</h4>
                            <ul className="space-y-3 text-[13px] text-gray-500">
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Доставка та оплата</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Гарантія</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Повернення товару</Link></li>
                            </ul>
                        </div>

                        {/* Сервіси */}
                        <div>
                            <h4 className="font-bold text-gray-900 text-[13px] mb-3">Сервіси</h4>
                            <ul className="space-y-3 text-[13px] text-gray-500">
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Бонусний рахунок Froggy</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Подарункові сертифікати</Link></li>
                            </ul>
                        </div>

                        {/* Партнерам */}
                        <div>
                            <h4 className="font-bold text-gray-900 text-[13px] mb-3">Партнерам</h4>
                            <ul className="space-y-3 text-[13px] text-gray-500">
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Продавати на Froggy Place</Link></li>
                                <li><Link to="#" className="hover:text-[#42b44d] transition-colors">Реклама на сайті</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-10 flex items-center justify-center">
                        <p className="text-xs text-gray-400">© 2024 FROGGYplace. Всі права захищені.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}