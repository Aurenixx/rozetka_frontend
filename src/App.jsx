// src/App.jsx
import { useEffect } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import useAuthStore from "./stores/authStore";

// Імпорт компонентів
import Header from "./components/Header";

// Імпорт сторінок магазину
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";


// Імпорт сторінок адмінки
import AdminLayout from "./layouts/AdminLayout";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import CreateProductPage from "./pages/admin/CreateProductPage";

// Створюємо обгортку для публічної частини магазину
const StoreLayout = () => (
  <>
    <Header />
    <main className="main-content">
      <Outlet /> {/* Тут будуть рендеритися всі сторінки магазину */}
    </main>
  </>
);

export default function App() {
  const { token, customer, fetchMe } = useAuthStore();

  useEffect(() => {
    if (token && !customer) {
      fetchMe();
    }
  }, [token, customer, fetchMe]);

  return (
    <Routes>
      {/* 🛒 ПУБЛІЧНА ЧАСТИНА (З шапкою магазину) */}
      <Route element={<StoreLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryId" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Route>

      {/* ⚙️ АДМІН-ПАНЕЛЬ (Без шапки магазину, зі своїм сайдбаром) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminProductsPage />} />
        <Route path="products/new" element={<CreateProductPage />} />
      </Route>
    </Routes>
  );
}