import { create } from "zustand";
import api from "../api/axios";

const useProductStore = create((set) => ({
    items: [],
    selectedProduct: null,
    isLoading: false,
    error: null,

    fetchProducts: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get("/products");

            // Зазираємо всередину об'єкта, який прислав бекенд, і дістаємо масив items
            const productsList = data.items || [];

            set({ items: productsList, isLoading: false });
        } catch (err) {
            console.log("Помилка при завантаженні товарів:", err);
            set({ error: "Не вдалося завантажити товари", isLoading: false });
        }
    },

    fetchProductById: async (id) => {
        set({ isLoading: true, error: null, selectedProduct: null });
        try {
            const { data } = await api.get(`/products/${id}`);
            set({ selectedProduct: data, isLoading: false });
        } catch (err) {
            set({ error: "Товар не знайдено", isLoading: false });
        }
    },
}));

export default useProductStore;