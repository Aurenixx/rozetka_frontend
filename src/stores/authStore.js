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
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get("/customers/me");
            set({ customer: data, isLoading: false });
        } catch (err) {
            set({ error: null, isLoading: false });
        }
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ customer: null, token: null, error: null });
    },
}));

export default useAuthStore;