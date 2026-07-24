import { create } from "zustand";
import api from "../api/axios";

const useProductStore = create((set) => ({
    items: [],
    selectedProduct: null,
    isLoading: false,
    error: null,

    // ЗМІНЕНО: Тепер приймаємо параметри (categoryId, search тощо)
    fetchProducts: async (params = {}) => {
        set({ isLoading: true, error: null });
        try {
            // Відкидаємо порожні параметри
            const validParams = Object.fromEntries(
                Object.entries(params).filter(([_, v]) => v != null && v !== "")
            );
            const queryString = new URLSearchParams(validParams).toString();
            const endpoint = queryString ? `/products?${queryString}` : "/products";

            const { data } = await api.get(endpoint);

            // Якщо бекенд повертає масив, беремо data. Якщо об'єкт з пагінацією - data.items
            const productsList = Array.isArray(data) ? data : (data.items || []);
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

    deleteProduct: async (id) => {
        try {
            await api.delete(`/products/${id}`);
            set((state) => ({
                items: state.items.filter((item) => item.id !== id)
            }));
            console.log(`✅ Товар з id ${id} успішно видалено`);
        } catch (err) {
            console.error("❌ Помилка при видаленні товару:", err);
            set({ error: "Не вдалося видалити товар" });
        }
    },

    createProduct: async (productData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post("/products", productData);
            set((state) => ({
                items: [...state.items, data],
                isLoading: false
            }));
            console.log("✅ Товар успішно створено");
            return true;
        } catch (err) {
            const message = err.response?.data?.message || err.response?.data?.error || err.message || "Не вдалося створити товар";
            console.error("❌ Помилка при створенні товару:", err.response?.data || err);
            set({ error: message, isLoading: false });
            return false;
        }
    },

    updateProduct: async (id, updatedData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.put(`/products/${id}`, updatedData);
            set((state) => ({
                items: state.items.map((item) =>
                    item.id.toString() === id.toString() ? { ...item, ...data } : item
                ),
                isLoading: false
            }));
            console.log(`✅ Товар з id ${id} успішно оновлено`);
            return true;
        } catch (err) {
            console.error("❌ Помилка при оновленні товару:", err);
            set({ error: "Не вдалося оновити товар", isLoading: false });
            return false;
        }
    }
}));

export default useProductStore;