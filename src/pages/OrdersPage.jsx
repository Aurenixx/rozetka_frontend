// src/pages/OrdersPage.jsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import useOrderStore from "../stores/orderStore";
import useAuthStore from "../stores/authStore";

export default function OrdersPage() {
    const { orders, isLoading, fetchMyOrders } = useOrderStore();
    const { customer } = useAuthStore();

    useEffect(() => {
        // Завантажуємо замовлення тільки якщо користувач авторизований
        if (customer) {
            fetchMyOrders();
        }
    }, [customer, fetchMyOrders]);

    if (!customer) {
        return (
            <div className="orders-error-page">
                <h2>Будь ласка, увійдіть в акаунт, щоб побачити свої замовлення.</h2>
                <Link to="/login" className="btn-login-redirect">Увійти</Link>
            </div>
        );
    }

    return (
        <div className="orders-page">
            <h1>Мої замовлення</h1>

            {isLoading ? (
                <div className="loading-state">Завантаження історії...</div>
            ) : orders.length === 0 ? (
                <div className="empty-state">У вас ще немає замовлень.</div>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <h3>Замовлення №{order.id}</h3>
                                <span className="order-date">{order.date}</span>
                            </div>
                            <div className="order-body">
                                <p><strong>Статус:</strong> <span className={`status-${order.status === 'Доставлено' ? 'success' : 'pending'}`}>{order.status}</span></p>
                                <p><strong>Адреса доставки:</strong> {order.deliveryAddress}</p>
                                {order.comment && <p><strong>Коментар:</strong> {order.comment}</p>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}