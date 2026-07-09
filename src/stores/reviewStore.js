import { create } from "zustand";
import api from "../api/axios";

const useReviewStore = create((set) => ({
    reviews: [],
    isLoading: false,
    error: null,

    fetchReviewsByProductId: async (productId) => {
        set({ isLoading: true, error: null });
        try {
            // Отримуємо відгуки для конкретного товару (тут усе було правильно!)
            const { data } = await api.get(`/products/${productId}/reviews`);
            set({ reviews: data, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити відгуки", isLoading: false });
        }
    },

    addReview: async (productId, author, rating, text) => {
        set({ isLoading: true, error: null });
        try {
            // 1. ВИПРАВЛЕНО АДРЕСУ ЗАПИТУ
            // 2. ВИПРАВЛЕНО ПОЛЯ (бекенд чекає 'comment', тому передаємо йому наш 'text' туди)
            const { data } = await api.post(`/products/${productId}/reviews`, {
                rating: Number(rating),
                comment: text
            });

            set((state) => ({
                reviews: [data, ...state.reviews],
                isLoading: false
            }));
            return true;
        } catch (err) {
            set({ error: "Помилка при додаванні відгуку", isLoading: false });
            return false;
        }
    }
}));

export default useReviewStore;