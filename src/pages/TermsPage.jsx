import CategoryList from "../components/CategoryList.jsx";

export default function TermsPage() {
    return (
        <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start">

            {/* Ліва бічна панель з категоріями */}
            <CategoryList />

            {/* Основний контент сторінки */}
            <main className="flex-1 bg-white rounded-2xl shadow-sm p-8 border border-gray-100">

                {/* Шапка сторінки */}
                <div className="mb-8">
                    <h1 className="text-[28px] font-extrabold text-gray-900 flex items-center gap-3">
                        <span className="text-3xl">📝</span> Угода користувача
                    </h1>
                    <p className="text-[13px] text-gray-400 mt-1 ml-11">
                        Останнє оновлення: Липень 2026 року
                    </p>
                </div>

                {/* Блоки з правилами */}
                <div className="space-y-4">

                    {/* 1. Загальні положення */}
                    <div className="border border-gray-100 rounded-2xl p-6 shadow-sm">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-3 flex items-center">
                            <span className="text-[#9333ea] mr-2">1.</span> Загальні положення
                        </h2>
                        <p className="text-[14px] text-gray-600 leading-relaxed">
                            Використовуючи наш інтернет-магазин <strong className="font-bold text-gray-900">Froggy Place</strong>, ви повністю погоджуєтеся з цими Правилами та Умовами. Будь ласка, уважно прочитайте їх перед використанням сайту.
                        </p>
                    </div>

                    {/* 2. Реєстрація та акаунт */}
                    <div className="border border-gray-100 rounded-2xl p-6 shadow-sm">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-3 flex items-center">
                            <span className="text-[#9333ea] mr-2">2.</span> Реєстрація та акаунт
                        </h2>
                        <p className="text-[14px] text-gray-600 leading-relaxed">
                            Користувач несе особисту відповідальність за збереження даних свого облікового запису та пароля до кабінету користувача. Усі дії, здійснені під вашим акаунтом, вважаються вашими діями.
                        </p>
                    </div>

                    {/* 3. Оформлення замовлення */}
                    <div className="border border-gray-100 rounded-2xl p-6 shadow-sm">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-3 flex items-center">
                            <span className="text-[#9333ea] mr-2">3.</span> Оформлення замовлення
                        </h2>
                        <ul className="list-disc list-outside ml-4 text-[14px] text-gray-600 leading-relaxed space-y-2 marker:text-gray-400">
                            <li>Замовлення приймаються цілодобово через інтерфейс сайту.</li>
                            <li>Всі ціни вказані у гривнях та містять податки, якщо не вказано інше.</li>
                            <li>Адміністрація залишає за собою право коригувати ціни у разі технічної помилки.</li>
                        </ul>
                    </div>

                    {/* 4. Повернення та гарантія */}
                    <div className="border border-gray-100 rounded-2xl p-6 shadow-sm">
                        <h2 className="text-[16px] font-bold text-gray-900 mb-3 flex items-center">
                            <span className="text-[#9333ea] mr-2">4.</span> Повернення та гарантія
                        </h2>
                        <p className="text-[14px] text-gray-600 leading-relaxed">
                            Обмін та повернення товарів відбувається відповідно до законодавства України про захист прав споживачів (протягом 14 днів з моменту покупки за умови збереження товарного вигляду та цілісності упаковки).
                        </p>
                    </div>

                    {/* Блок-підказка знизу */}
                    <div className="bg-[#f6f2fe] rounded-2xl p-5 mt-6 flex items-start gap-3 border border-purple-50">
                        <span className="text-xl shrink-0 leading-none">💡</span>
                        <p className="text-[14px] text-[#4e3a8a] font-medium leading-relaxed">
                            Якщо у вас виникли будь-які запитання чи труднощі з оформленням, ви завжди можете звернутися до нашої служби підтримки через особистий кабінет!
                        </p>
                    </div>

                </div>
            </main>
        </div>
    );
}