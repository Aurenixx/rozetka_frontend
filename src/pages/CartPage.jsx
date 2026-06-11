// src/pages/CartPage.jsx
import { Link } from "react-router-dom";
import useCartStore from "../stores/cartStore";

export default function CartPage() {
    const { cartItems, removeFromCart } = useCartStore();

    // Обчислюємо загальну суму всіх товарів у кошику
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    if (cartItems.length === 0) {
        return (
            <div className="cart-page-empty">
                <h2>Ваш кошик порожній</h2>
                <Link to="/" className="back-link">Перейти до каталогу</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Кошик</h1>

            <div className="cart-list">
                {cartItems.map((item) => (
                    <div key={item.product.id} className="cart-item">
                        <img src={item.product.mainImageUrl} alt={item.product.name} className="cart-item-image" width="50" />
                        <div className="cart-item-info">
                            <h3 className="cart-item-title">{item.product.name}</h3>
                            <p className="cart-item-price">{item.product.price} ₴ х {item.quantity} шт.</p>
                        </div>
                        <button className="btn-remove" onClick={() => removeFromCart(item.product.id)}>
                            Видалити
                        </button>
                    </div>
                ))}
            </div>

            <div className="cart-summary">
                <h2>Разом: {totalPrice} ₴</h2>
                {/* <-- Замінили button на Link для правильного переходу */}
                <Link to="/checkout" className="btn-checkout">Оформити замовлення</Link>
            </div>
        </div>
    );
}