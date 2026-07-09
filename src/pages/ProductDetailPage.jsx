// src/pages/ProductDetailPage.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useProductStore from "../stores/productStore";
import useCartStore from "../stores/cartStore";
import useReviewStore from "../stores/reviewStore";
import useAuthStore from "../stores/authStore";

export default function ProductDetailPage() {
    const { id } = useParams();

    const { selectedProduct, isLoading: productLoading, fetchProductById } = useProductStore();
    const { addToCart } = useCartStore();
    const { reviews, isLoading: reviewsLoading, fetchReviewsByProductId, addReview } = useReviewStore();
    const { customer } = useAuthStore();

    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState("");

    useEffect(() => {
        if (id) {
            fetchProductById(id);
            fetchReviewsByProductId(id);
        }
    }, [id, fetchProductById, fetchReviewsByProductId]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!reviewText.trim()) return;

        const authorName = customer ? customer.firstName : "Гість";

        const success = await addReview(id, authorName, rating, reviewText);
        if (success) {
            setReviewText("");
            setRating(5);
        }
    };

    if (productLoading) return <div className="loading-state">Завантаження товару...</div>;
    if (!selectedProduct) return <div className="error-state">Товар не знайдено</div>;

    return (
        <div className="product-detail-page">
            <Link to="/" className="back-link">← Повернутися до каталогу</Link>

            <div className="product-detail-container">
                <div className="product-detail-image-wrapper">
                    <img src={selectedProduct.mainImageUrl} alt={selectedProduct.name} className="product-detail-image" />
                </div>

                <div className="product-detail-info">
                    <span className="product-category">{selectedProduct.categoryName}</span>
                    <h1 className="product-title">{selectedProduct.name}</h1>
                    <p className="product-brand">Бренд: {selectedProduct.brand}</p>
                    <p className="product-description">{selectedProduct.description}</p>

                    <div className="product-action-block">
                        <span className="product-price">{selectedProduct.price} ₴</span>
                        <button className="btn-buy" onClick={() => { addToCart(selectedProduct); alert("Товар додано в кошик!"); }}>
                            Додати в кошик
                        </button>
                    </div>
                </div>
            </div>

            {/* Блок з відгуками */}
            <div className="reviews-section" style={{ marginTop: "40px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
                <h2>Відгуки покупців</h2>

                {customer ? (
                    <form onSubmit={handleReviewSubmit} className="review-form" style={{ marginBottom: "30px", padding: "15px", background: "#f9f9f9" }}>
                        <h3>Залишити відгук</h3>
                        <div style={{ marginBottom: "10px" }}>
                            <label>Оцінка: </label>
                            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                                <option value={5}>5 зірок</option>
                                <option value={4}>4 зірки</option>
                                <option value={3}>3 зірки</option>
                                <option value={2}>2 зірки</option>
                                <option value={1}>1 зірка</option>
                            </select>
                        </div>
                        <textarea
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder="Напишіть ваші враження про товар..."
                            rows="3"
                            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
                            required
                        />
                        <button type="submit" className="btn-submit">Відправити відгук</button>
                    </form>
                ) : (
                    <p className="login-prompt">Будь ласка, <Link to="/login">увійдіть</Link>, щоб залишити відгук.</p>
                )}

                {reviewsLoading ? (
                    <p>Завантаження відгуків...</p>
                ) : reviews.length === 0 ? (
                    <p>Ще немає відгуків. Будьте першим!</p>
                ) : (
                    <div className="reviews-list">
                        {reviews.map((review) => (
                            <div key={review.id} className="review-card" style={{ marginBottom: "15px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
                                <div className="review-header">
                                    <strong>{review.author}</strong>
                                    <span style={{ color: "orange", marginLeft: "10px" }}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                                </div>
                                {/* Тут змінено {review.text} на {review.comment} */}
                                <p className="review-text" style={{ marginTop: "5px" }}>{review.comment}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}