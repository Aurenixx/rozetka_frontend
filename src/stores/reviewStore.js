// src/stores/reviewStore.js
import { create } from "zustand";

const useReviewStore = create((set) => ({
    reviews: [],
    isLoading: false,
    error: null,

    fetchReviewsByProductId: async (productId) => {
        set({ isLoading: true, error: null });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            const mockReviews = [
                { id: 101, productId: Number(productId), author: "Олексій", rating: 5, text: "Класний телефон, камера просто вогонь!", date: "05.06.2026" },
                { id: 102, productId: Number(productId), author: "Марія", rating: 4, text: "Все супер, але батарея могла б тримати довше.", date: "08.06.2026" }
            ];

            set({ reviews: mockReviews, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити відгуки", isLoading: false });
        }
    },

    addReview: async (productId, author, rating, text) => {
        set({ isLoading: true, error: null });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            const newReview = {
                id: Math.floor(Math.random() * 1000),
                productId: Number(productId),
                author,
                rating: Number(rating),
                text,
                date: new Date().toLocaleDateString("uk-UA")
            };

            set((state) => ({
                reviews: [newReview, ...state.reviews],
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