// src/App.jsx
import { useEffect } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import useAuthStore from "./stores/authStore";
import './index.css'

// Імпорт компонентів
import Header from "./components/Header";
import Footer from "./components/Footer";

// Імпорт сторінок магазину
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";
import ReviewsPage from "./pages/ReviewsPage.jsx";
import CategoryList from "./pages/CategoryList";
import SubcategoryChips from "./components/SubcategoryChips.jsx";
import CatalogPage from "./pages/CatalogPage"; // Стара сторінка товарів
import CatalogMenu from "./pages/CatalogMenu.jsx"; // НОВА сторінка меню
import ParcelsPage from "./pages/ParcelsPage.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import BrandChips from "./components/BrandChips.jsx";
import FilterSidebar from "./components/FilterSidebar.jsx";
import ViewedPage from "./pages/ViewedPage.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import MessagePage from "./pages/MessagePage.jsx";
import OffersPage from "./pages/OffersPage.jsx";
import ComparePage from "./pages/ComparePage.jsx";
import BonusPage from "./pages/BonusPage.jsx";
import PromotionsPage from "./pages/PromotionsPage.jsx";
import SizesPage from "./pages/SizesPage.jsx";
import WalletPage from "./pages/WalletPage.jsx";
import SubscriptionsPage from "./pages/SubscriptionsPage.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import MobileMenu from "./components/MobileMenu.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import TermsPage from './pages/TermsPage.jsx';

// Імпорт сторінок адмінки
import AdminLayout from "./layouts/AdminLayout";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import CreateProductPage from "./pages/admin/CreateProductPage";
import EditProductPage from "./pages/admin/EditProductPage.jsx";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";

// Створюємо обгортку для публічної частини магазину
const StoreLayout = () => (
  <>
    <Header />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer />
  </>
);

export default function App() {
  const { token, customer, fetchMe } = useAuthStore();

  useEffect(() => {
    const hasCustomer = customer && Object.keys(customer).length > 0;
    if (token && !hasCustomer) {
      fetchMe();
    }
  }, [token, customer, fetchMe]);

  return (
    <Routes>
      {/* 🛒 ПУБЛІЧНА ЧАСТИНА */}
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
        <Route path="/messages" element={<MessagePage />} />
        <Route path="/reviews" element={<ReviewsPage />} />

        {/* === ОСЬ ТУТ РОЗДІЛЕНІ МАРШРУТИ === */}
        <Route path="/catalog" element={<CatalogPage />} /> {/* Стара сторінка товарів */}
        <Route path="/categories-menu" element={<CatalogMenu />} /> {/* Нове мега-меню */}

        <Route path="/categories" element={<CategoryList />} />
        <Route path="/subcategories" element={<SubcategoryChips />} />
        <Route path="/parcels" element={<ParcelsPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/brands" element={<BrandChips />} />
        <Route path="/filter" element={<FilterSidebar />} />
        <Route path="/viewed" element={<ViewedPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/bonus" element={<BonusPage />} />
        <Route path="/promotions" element={<PromotionsPage />} />
        <Route path="/sizes" element={<SizesPage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/subscriptions" element={<SubscriptionsPage />} />
        <Route path="/chat" element={<ChatWidget />} />
        <Route path="/mobile-menu" element={<MobileMenu />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>

      {/* ⚙️ АДМІН-ПАНЕЛЬ */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminProductsPage />} />
        <Route path="create" element={<CreateProductPage />} />
        <Route path="edit/:id" element={<EditProductPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="users" element={<AdminUsersPage />} />
      </Route>
    </Routes>
  );
}