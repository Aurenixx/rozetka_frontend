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

    // 👇 НОВА ФУНКЦІЯ ВИДАЛЕННЯ З РЕАЛЬНИМ API 👇
    deleteProduct: async (id) => {
        try {
            // 1. Відправляємо запит на бекенд
            await api.delete(`/products/${id}`);

            // 2. Оновлюємо стан: фільтруємо поточний масив
            set((state) => ({
                items: state.items.filter((item) => item.id !== id)
            }));

            console.log(`Товар з id ${id} успішно видалено`);
        } catch (err) {
            console.log("Помилка при видаленні товару:", err);
            set({ error: "Не вдалося видалити товар" });
        }
    },

    // 👇 НОВА ФУНКЦІЯ СТВОРЕННЯ ТОВАРУ 👇
    createProduct: async (productData) => {
        set({ isLoading: true, error: null });
        try {
            // Відправляємо дані нового товару на бекенд
            const { data } = await api.post("/products", productData);

            // Додаємо новий товар до поточного списку в стейті
            set((state) => ({
                items: [...state.items, data],
                isLoading: false
            }));

            return true; // Повертаємо true, щоб компонент знав про успіх
        } catch (err) {
            console.log("Помилка при створенні товару:", err);
            set({ error: "Не вдалося створити товар", isLoading: false });
            return false;
        }
    }
}));

export default useProductStore;