// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";
import useCartStore from "../stores/cartStore";

export default function Header() {
    const { customer, logout } = useAuthStore();
    const { cartItems } = useCartStore();
    const navigate = useNavigate();

    // Рахуємо кількість товарів у кошику
    const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // Функція для виходу з акаунту
    const handleLogout = () => {
        logout();
        navigate("/"); // Після виходу перекидаємо на головну
    };

    return (
        <header className="site-header">
            <nav className="main-nav">
                <div className="nav-left">
                    <Link to="/" className="nav-logo">Магазин</Link>
                </div>

                <div className="nav-right">
                    <Link to="/cart" className="nav-cart-link">
                        Кошик {totalItemsCount > 0 && <span className="cart-badge">({totalItemsCount})</span>}
                    </Link>

                    {/* Динамічний блок авторизації */}
                    {customer ? (
                        <div className="user-menu">
                            <span className="user-greeting">Привіт, {customer.firstName}!</span>
                            {/* 👇 Додали лінк на нову сторінку */}
                            <Link to="/orders" className="nav-orders-link">Мої замовлення</Link>
                            <button onClick={handleLogout} className="btn-logout">Вийти</button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-login-link">Увійти</Link>
                    )}
                </div>
            </nav>
        </header>
    );
}