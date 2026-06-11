// src/stores/authStore.js
import { create } from "zustand";
import api from "../api/axios";

const useAuthStore = create((set) => ({
    customer: null,
    token: localStorage.getItem("token") ?? null,
    isLoading: false,
    error: null,

    // POST /auth/register
    register: async (firstName, lastName, email, password, phoneNumber) => {
        set({ isLoading: true, error: null });
        try {
            // ⚠️ КОЛИ БЕКЕНД БУДЕ ГОТОВИЙ, розкоментуй цей блок:
            // const { data } = await api.post("/auth/register", { firstName, lastName, email, password, phoneNumber });
            // localStorage.setItem("token", data.token);
            // set({ token: data.token, customer: data.customer, isLoading: false });
            // return true;

            // 👇 А поки імітуємо успішну реєстрацію (заглушка):
            await new Promise(resolve => setTimeout(resolve, 800)); // Імітація затримки мережі

            const mockToken = "fake-jwt-token-123";
            const mockCustomer = { id: 1, firstName, lastName, email, role: "Customer" };

            localStorage.setItem("token", mockToken);
            set({ token: mockToken, customer: mockCustomer, isLoading: false });
            return true;

        } catch (err) {
            set({ error: "Помилка реєстрації", isLoading: false });
            return false;
        }
    },

    // POST /auth/login
    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            // ⚠️ КОЛИ БЕКЕНД БУДЕ ГОТОВИЙ, розкоментуй:
            // const { data } = await api.post("/auth/login", { email, password });
            // ... збереження токена ...

            // 👇 Заглушка для логіну:
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockToken = "fake-jwt-token-123";
            const mockCustomer = { id: 1, firstName: "Користувач", lastName: "Тестовий", email, role: "Customer" };

            localStorage.setItem("token", mockToken);
            set({ token: mockToken, customer: mockCustomer, isLoading: false });
            return true;

        } catch (err) {
            set({ error: "Невірний email або пароль", isLoading: false });
            return false;
        }
    },

    // GET /customers/me
    fetchMe: async () => {
        set({ isLoading: true, error: null });
        try {
            // ⚠️ КОЛИ БЕКЕНД БУДЕ ГОТОВИЙ, розкоментуй:
            // const { data } = await api.get("/customers/me");
            // set({ customer: data, isLoading: false });

            // 👇 Заглушка для відновлення профілю при оновленні сторінки:
            await new Promise(resolve => setTimeout(resolve, 400));
            const mockCustomer = { id: 1, firstName: "Користувач", lastName: "Тестовий", email: "test@example.com", role: "Customer" };
            set({ customer: mockCustomer, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити профіль", isLoading: false });
        }
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ customer: null, token: null, error: null });
    },
}));

export default useAuthStore;