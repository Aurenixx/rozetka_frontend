// src/pages/CheckoutPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useCartStore from "../stores/cartStore";
import useOrderStore from "../stores/orderStore";

export default function CheckoutPage() {
    const [address, setAddress] = useState("");
    const [comment, setComment] = useState("");

    const { cartItems, clearCart } = useCartStore(); // Беремо товари та функцію очищення
    const { createOrder, isLoading, error } = useOrderStore(); // Беремо логіку замовлення
    const navigate = useNavigate();

    // Якщо кошик порожній, не даємо оформлювати замовлення
    if (cartItems.length === 0) {
        return <div className="checkout-empty">Ваш кошик порожній.</div>;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Форматуємо товари так, як вимагає ТЗ бекенду [{ productId, quantity }]
        const itemsForApi = cartItems.map(item => ({
            productId: item.product.id,
            quantity: item.quantity
        }));

        // Відправляємо запит
        const orderData = await createOrder(address, itemsForApi, comment);

        if (orderData) {
            clearCart(); // Очищаємо кошик
            alert(`Дякуємо! Замовлення №${orderData.id} успішно оформлено.`);
            navigate("/"); // Повертаємо на головну сторінку
        }
    };

    return (
        <div className="checkout-page">
            <h1>Оформлення замовлення</h1>

            <form onSubmit={handleSubmit} className="checkout-form">
                <div className="form-group">
                    <label>Адреса доставки:</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                        className="checkout-input"
                        placeholder="Місто, відділення НП..."
                    />
                </div>

                <div className="form-group">
                    <label>Коментар (необов'язково):</label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="checkout-textarea"
                    />
                </div>

                {error && <p className="error-text">{error}</p>}

                <button type="submit" disabled={isLoading} className="btn-submit">
                    {isLoading ? "Обробка..." : "Підтвердити замовлення"}
                </button>
            </form>
        </div>
    );
}