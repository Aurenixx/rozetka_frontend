import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
    // Якщо бекенд прислав null, беремо нашу красиву картинку-заглушку
    const defaultImage = "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop";
    const imageUrl = product.mainImageUrl ? product.mainImageUrl : defaultImage;

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-card-link">
                <img
                    src={imageUrl}
                    alt={product.name}
                    className="product-card-image"
                />
                <p className="product-card-category">{product.categoryName}</p>
                <h3 className="product-card-title">{product.name}</h3>
            </Link>

            <div className="product-card-bottom">
                <span className="product-card-price">{product.price} ₴</span>
                <button className="btn-buy-small">Купити</button>
            </div>
        </div>
    );
}