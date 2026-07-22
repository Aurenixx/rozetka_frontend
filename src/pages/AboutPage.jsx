import { Link } from "react-router-dom";

export default function AboutPage() {
    return (
        <div className="bg-[#f5f5f5] min-h-screen py-6 px-4">
            <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row gap-6 items-start">

                {/* ЛІВА ЧАСТИНА: Бічне меню інформації */}
                <aside className="w-full md:w-[260px] bg-white rounded-2xl p-3 shadow-sm shrink-0">
                    <nav className="flex flex-col gap-1">
                        {/* Інформація про компанію */}
                        <Link to="/about" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium bg-[#eefaf0] text-[#42b44d] transition">
                            Про нас
                        </Link>
                        <Link to="/terms" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Умови використання сайту
                        </Link>
                        <Link to="/vacancy" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Вакансії
                        </Link>
                        <Link to="/contacts" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Контакти
                        </Link>
                        <Link to="/faq" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition mb-2">
                            Запитання та відповіді
                        </Link>

                        {/* Допомога */}
                        <Link to="/delivery" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Доставка та оплата
                        </Link>
                        <Link to="/credit" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Кредит та оплата частинами
                        </Link>
                        <Link to="/warranty" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Гарантія
                        </Link>
                        <Link to="/returns" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Повернення товару
                        </Link>
                        <Link to="/service-centers" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition mb-2">
                            Сервісні центри
                        </Link>

                        {/* Інші посилання */}
                        <Link to="/bonus" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Бонусний рахунок Froggy
                        </Link>
                        <Link to="/card" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Картка Froggy Place
                        </Link>
                        <Link to="/gift-cards" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Подарункові сертифікати
                        </Link>
                        <Link to="/exchange" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition mb-2">
                            Froggy обмін
                        </Link>
                        <Link to="/corporate" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Корпоративним клієнтам
                        </Link>
                        <Link to="/sell" className="block px-4 py-2.5 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 hover:text-[#42b44d] transition">
                            Продавати на Froggy Place
                        </Link>
                    </nav>
                </aside>

                {/* ПРАВА ЧАСТИНА: Основний контент сторінки */}
                <main className="flex-1 bg-white rounded-2xl shadow-sm p-8 md:p-12">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Про нас</h1>

                    {/* Секція 1: Ласкаво просимо */}
                    <section className="mb-12">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Ласкаво просимо до Froggy Place</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed text-[15px]">
                            Froggy Place — це маркетплейс для тих, хто любить купувати розумно. Ми створили місце, де можна знайти потрібні товари, порівняти пропозиції та обрати найвигідніший варіант без довгих пошуків.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed text-[15px]">
                            Наша жабка стала символом економних покупок. Вона нагадує просту істину: якщо переплачувати, то потім може «душити жаба». Тому ми робимо все, щоб ваші покупки були вигідними, зручними та приносили задоволення.
                        </p>

                        {/* Банер-логотип */}
                        <div className="bg-gray-50 rounded-2xl py-12 flex flex-col items-center justify-center">
                            <div className="w-20 h-20 bg-[#42b44d] rounded-full flex items-center justify-center text-4xl mb-3 shadow-lg">
                                🐸
                            </div>
                            <span className="text-[28px] font-extrabold tracking-tight text-[#1a103c]">
                                FROGGY<span className="font-medium">PLACE</span>
                            </span>
                        </div>
                    </section>

                    {/* Секція 2: Наша місія */}
                    <section className="mb-12">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Наша місія</h2>
                        <p className="text-[#42b44d] font-semibold mb-3 text-[16px]">
                            Допомагати людям знаходити найкращі пропозиції та купувати впевнено.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-[15px]">
                            Ми прагнемо створити платформу, де покупець завжди почувається комфортно: легко знаходить потрібний товар, бачить чесну інформацію та отримує якісний сервіс.
                        </p>
                    </section>

                    {/* Секція 3: Чому саме жабка? (Зелений блок) */}
                    <section className="bg-[#f2fcf4] rounded-2xl p-8 mb-12 border border-[#e1f5e6]">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Чому саме жабка?</h2>
                        <p className="text-gray-800 font-medium mb-6 text-[15px]">
                            Жабка Froggy — стоїть на варті ваших грошей і завжди шукає найкращі пропозиції.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-700 text-[15px]">
                                <span className="text-xl">🐸</span>
                                <span><strong className="font-bold text-gray-900">Допомагає знаходити</strong> вигідні ціни</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700 text-[15px]">
                                <span className="text-xl">🐸</span>
                                <span><strong className="font-bold text-gray-900">Нагадує</strong> купувати розумно</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700 text-[15px]">
                                <span className="text-xl">🐸</span>
                                <span><strong className="font-bold text-gray-900">Робить шопінг</strong> трохи веселішим</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700 text-[15px]">
                                <span className="text-xl">🐸</span>
                                <span><strong className="font-bold text-gray-900">Символізує нашу головну ідею</strong> — «Купуй у нас, щоб жаба не душила»</span>
                            </li>
                        </ul>
                    </section>

                    {/* Секція 4: Наші цінності (Плитки) */}
                    <section className="mb-12">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Наші цінності</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-[#f9fafb] p-6 rounded-2xl border border-gray-100">
                                <h3 className="font-bold text-gray-900 mb-2">Вигода</h3>
                                <p className="text-gray-600 text-[14px]">Хороші покупки не повинні коштувати зайвого.</p>
                            </div>
                            <div className="bg-[#f9fafb] p-6 rounded-2xl border border-gray-100">
                                <h3 className="font-bold text-gray-900 mb-2">Довіра</h3>
                                <p className="text-gray-600 text-[14px]">Ми цінуємо чесність і прозорість у всьому.</p>
                            </div>
                            <div className="bg-[#f9fafb] p-6 rounded-2xl border border-gray-100">
                                <h3 className="font-bold text-gray-900 mb-2">Зручність</h3>
                                <p className="text-gray-600 text-[14px]">Менше кліків, більше задоволення від результату.</p>
                            </div>
                            <div className="bg-[#f9fafb] p-6 rounded-2xl border border-gray-100">
                                <h3 className="font-bold text-gray-900 mb-2">Розвиток</h3>
                                <p className="text-gray-600 text-[14px]">Щодня покращуємо платформу для покупців і продавців.</p>
                            </div>
                        </div>
                    </section>

                    {/* Секція 5: Froggy Place сьогодні */}
                    <section className="mb-12">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Froggy Place сьогодні</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed text-[15px]">
                            Ми будуємо не просто магазин, а цілу екосистему вигідних покупок. Тут зустрічаються покупці, які хочуть заощаджувати, і продавці, які готові запропонувати свої найкращі товари.
                        </p>
                        <p className="text-gray-900 font-semibold mb-8 text-[15px]">
                            І поки інші шукають, де дешевше, наша жабка вже знайшла це місце для вас. 💚 🐸
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-[#f9fafb] p-8 rounded-2xl border border-gray-100 flex flex-col h-full">
                                <h3 className="font-bold text-gray-900 mb-3 text-[17px]">Зручна доставка</h3>
                                <p className="text-gray-600 text-[14px] leading-relaxed mb-6 flex-grow">
                                    Ми знаємо, що знайти товар — це лише половина справи. Тому Froggy Place співпрацює з надійними службами доставки по всій Україні, щоб ваші замовлення прибували швидко та безпечно. Від великого міста до маленького селища — ми допомагаємо доставляти покупки туди, де вони потрібні.
                                </p>
                                <Link to="/delivery" className="text-[#42b44d] font-medium text-[14px] hover:underline inline-flex items-center gap-1 mt-auto">
                                    Доставка та оплата
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                </Link>
                            </div>

                            <div className="bg-[#f9fafb] p-8 rounded-2xl border border-gray-100 flex flex-col h-full">
                                <h3 className="font-bold text-gray-900 mb-3 text-[17px]">Повернення та підтримка</h3>
                                <p className="text-gray-600 text-[14px] leading-relaxed mb-6 flex-grow">
                                    Якщо товар не підійшов або виникли питання щодо замовлення, наша команда підтримки завжди готова допомогти. Ми прагнемо зробити покупки на Froggy Place максимально комфортними та прозорими для кожного нашого користувача.
                                </p>
                                <Link to="/returns" className="text-[#42b44d] font-medium text-[14px] hover:underline inline-flex items-center gap-1 mt-auto">
                                    Умови повернення
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Фінальний заклик до дії */}
                    <section className="text-center mt-16 pt-8 border-t border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Чекаємо саме на вас!</h2>
                        <p className="text-gray-600 mb-6 text-[15px]">
                            Приєднуйтеся до тисяч покупців, які вже обирають вигідний шопінг разом із Froggy Place.
                        </p>
                        <p className="font-bold text-gray-900 text-[18px] mb-8">
                            Купуй у нас, щоб жаба не душила.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-[#42b44d] text-white font-bold text-[15px] px-10 py-3.5 rounded-full shadow-md hover:bg-[#39a343] hover:shadow-lg hover:-translate-y-0.5 transition duration-200"
                        >
                            Стрибнути до покупок
                        </Link>
                    </section>

                </main>
            </div>
        </div>
    );
}