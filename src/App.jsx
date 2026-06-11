// src/App.jsx
import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useAuthStore from "./stores/authStore";

// Імпорт компонентів
import Header from "./components/Header"; // <-- Наша нова шапка

// Імпорт сторінок
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";

export default function App() {
  const { token, customer, fetchMe } = useAuthStore();

  useEffect(() => {
    if (token && !customer) {
      fetchMe();
    }
  }, [token, customer, fetchMe]);

  return (
    <>
      <Header /> {/* <-- Шапка тепер над усіма маршрутами! */}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
    </>
  );
}