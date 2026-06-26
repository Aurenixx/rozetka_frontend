import { create } from "zustand";
import api from "../api/axios"; // 👈 ДОДАЛИ ІМПОРТ

const useReviewStore = create((set) => ({
    reviews: [],
    isLoading: false,
    error: null,

    fetchReviewsByProductId: async (productId) => {
        set({ isLoading: true, error: null });
        try {
            // Отримуємо відгуки для конкретного товару
            const { data } = await api.get(`/products/${productId}/reviews`);
            set({ reviews: data, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити відгуки", isLoading: false });
        }
    },

    addReview: async (productId, author, rating, text) => {
        set({ isLoading: true, error: null });
        try {
            // Відправляємо новий відгук
            const { data } = await api.post("/reviews", {
                productId: Number(productId),
                author,
                rating: Number(rating),
                text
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