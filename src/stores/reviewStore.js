import { create } from "zustand";
import api from "../api/axios";

const useReviewStore = create((set) => ({
    reviews: [],
    myReviews: [], // Окремий стан для сторінки "Мої відгуки"
    isLoading: false,
    error: null,

    fetchReviewsByProductId: async (productId) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get(`/products/${productId}/reviews`);
            set({ reviews: data, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити відгуки", isLoading: false });
        }
    },

    // Змінено: приймаємо currentCustomer для миттєвого відображення
    addReview: async (productId, rating, text, currentCustomer) => {
        set({ isLoading: true, error: null });
        try {
            // Дістаємо токен
            const token = localStorage.getItem("token") || localStorage.getItem("access_token");

            // Відправляємо запит з токеном у заголовках
            const { data } = await api.post(`/products/${productId}/reviews`, {
                rating: Number(rating),
                comment: text
            }, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : undefined
                }
            });

            // Формуємо новий відгук. Якщо бекенд не встиг повернути ім'я, беремо його з нашого стору
            const newReview = {
                ...data,
                customerName: data.customerName || currentCustomer?.firstName || "Admin"
            };

            set((state) => ({
                reviews: [newReview, ...state.reviews],
                isLoading: false
            }));
            return true;
        } catch (err) {
            console.error("Помилка при додаванні відгуку:", err);
            set({ error: "Помилка при додаванні відгуку", isLoading: false });
            return false;
        }
    },

    // Отримання відгуків для сторінки профілю (ReviewsPage)
    fetchMyReviews: async () => {
        set({ isLoading: true, error: null });
        try {
            const token = localStorage.getItem("token") || localStorage.getItem("access_token");
            const { data } = await api.get(`/reviews/my`, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : undefined
                }
            });
            set({ myReviews: data, isLoading: false });
        } catch (err) {
            console.error("Помилка завантаження моїх відгуків:", err);
            set({ error: "Не вдалося завантажити мої відгуки", isLoading: false });
        }
    }
}));

export default useReviewStore;