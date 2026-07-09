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
        <header style={{
            display: 'flex',
            justifyContent: 'space-between', // Розсуває логотип і меню по краях
            alignItems: 'center', // Вирівнює все по вертикалі
            padding: '15px 30px',
            backgroundColor: '#1a1a2e', // Темний фон шапки
            borderBottom: '1px solid #333'
        }}>
            {/* ЛІВА ЧАСТИНА: Логотип */}
            <div>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '24px', fontWeight: 'bold' }}>
                    Магазин
                </Link>
            </div>

            {/* ПРАВА ЧАСТИНА: Меню і Кошик */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>

                {/* Кошик */}
                <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontSize: '16px', display: 'flex', alignItems: 'center' }}>
                    Кошик
                    {totalItemsCount > 0 && (
                        <span style={{
                            background: '#ff4d4f',
                            color: 'white',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            marginLeft: '8px',
                            fontWeight: 'bold'
                        }}>
                            {totalItemsCount}
                        </span>
                    )}
                </Link>

                {/* Блок користувача */}
                {customer ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <span style={{ color: '#a8b2d1' }}>Привіт, <strong>{customer.firstName}</strong>!</span>

                        <Link to="/profile" style={{ color: '#a8b2d1', textDecoration: 'none' }}>Мій профіль</Link>
                        <Link to="/orders" style={{ color: '#a8b2d1', textDecoration: 'none' }}>Мої замовлення</Link>

                        <button
                            onClick={handleLogout}
                            style={{
                                padding: '8px 16px',
                                background: '#ff4d4f',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            Вийти
                        </button>
                    </div>
                ) : (
                    <Link
                        to="/login"
                        style={{
                            padding: '8px 20px',
                            background: '#007bff',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '5px',
                            fontWeight: 'bold'
                        }}
                    >
                        Увійти
                    </Link>
                )}
            </div>
        </header>
    );
}