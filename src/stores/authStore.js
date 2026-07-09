import { create } from "zustand";
import api from "../api/axios";

const useAuthStore = create((set) => ({
    customer: null,
    token: localStorage.getItem("token") ?? null,
    isLoading: false,
    error: null,

    register: async (firstName, lastName, email, password, phoneNumber) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post("/auth/register", { firstName, lastName, email, password, phoneNumber });
            localStorage.setItem("token", data.token);
            set({ token: data.token, customer: data.customer, isLoading: false });
            return true;
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Помилка реєстрації";
            set({ error: errorMessage, isLoading: false });
            return false;
        }
    },

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post("/auth/login", { email, password });
            localStorage.setItem("token", data.token);
            set({ token: data.token, customer: data.customer, isLoading: false });
            return true;
        } catch (err) {
            set({ error: "Невірний email або пароль", isLoading: false });
            return false;
        }
    },

    fetchMe: async () => {
        const currentToken = localStorage.getItem("token");
        if (!currentToken) return; // Якщо токена немає, навіть не робимо запит

        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get("/customers/me");
            set({ customer: data, isLoading: false });
        } catch (err) {
            // Якщо сталася помилка (наприклад, токен старий) — видаляємо його і чистимо стан
            localStorage.removeItem("token");
            set({ customer: null, token: null, error: null, isLoading: false });
        }
    },
    updateProfile: async (updatedData) => {
        set({ isLoading: true, error: null });
        try {
            // Відправляємо оновлені дані на бекенд
            const { data } = await api.put("/customers/me", updatedData);
            // Оновлюємо дані користувача в пам'яті сайту
            set({ customer: data, isLoading: false });
            return true;
        } catch (err) {
            set({ error: "Помилка оновлення даних", isLoading: false });
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ customer: null, token: null, error: null });
    },
}));

export default useAuthStore;