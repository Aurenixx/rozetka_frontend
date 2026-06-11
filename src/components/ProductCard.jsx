import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-card-link">
                <img
                    src={product.mainImageUrl}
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