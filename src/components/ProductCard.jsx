import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
    return (
        <Link
            to={`/product/${product.id}`}
            className="product-card bg-white rounded-2xl border border-gray-100 p-4 block"
            style={{ textDecoration: 'none' }}
        >
            {/* Верхній рядок: Кнопка улюблене та бейдж */}
            <div className="flex justify-between items-start mb-2">
                <button
                    onClick={(e) => {
                        e.preventDefault(); // Запобігає переходу на сторінку товару при кліку на серце
                    }}
                    className="wish-btn text-gray-300 hover:text-red-400 transition"
                >
                    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Логіка бейджів */}
                {product.discount ? (
                    <span className="text-[10px] bg-yellow-50 text-yellow-700 font-semibold px-1.5 py-0.5 rounded">
                        ⚡ {product.discount}% -
                    </span>
                ) : product.isNew ? (
                    <span className="text-[10px] bg-green-50 text-green-700 font-semibold px-1.5 py-0.5 rounded">
                        Новинка
                    </span>
                ) : (
                    <span className="text-[10px] text-gray-300">○○</span>
                )}
            </div>

            {/* Контейнер для зображення АБО емодзі */}
            <div className="h-28 flex items-center justify-center mb-2 overflow-hidden">
                {product.mainImageUrl ? (
                    <img
                        src={product.mainImageUrl}
                        alt={product.name}
                        className="w-full h-full object-contain"
                    />
                ) : (
                    // Якщо картинки немає, виводимо емодзі. Клас text-6xl робить його великим.
                    <span className="text-6xl">{product.emoji || "📦"}</span>
                )}
            </div>

            {/* Назва товару */}
            <p className="text-[12px] text-gray-700 leading-snug line-clamp-2 mb-1.5 min-h-[32px]">
                {product.name}
            </p>

            {/* Зірочки рейтингу та кількість відгуків */}
            <div className="flex items-center gap-1 mb-1.5">
                <span className="text-yellow-400 text-xs">★★★★★</span>
                <span className="text-[11px] text-gray-400">({product.reviewsCount || 0})</span>
            </div>

            {/* Нижня частина з ціною та кнопкою кошика */}
            <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-gray-900">
                    {product.price} грн
                </span>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                    }}
                    className="bg-[#42b44d] text-white p-1.5 rounded-lg hover:bg-[#39a343] transition shrink-0"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                </button>
            </div>
        </Link>
    );
}