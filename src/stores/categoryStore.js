// src/stores/categoryStore.js
import { create } from 'zustand';
import api from "../api/axios";

const useCategoryStore = create((set) => ({
    categories: [],
    isLoading: false,
    error: null,

    // Функції для роботи з категоріями (CRUD)
    fetchCategories: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get('/categories');
            set({ categories: Array.isArray(data) ? data : (data.items || []), isLoading: false });
        } catch (error) {
            set({ error: error.message || 'Не вдалося завантажити категорії', isLoading: false });
            console.error("Помилка fetchCategories:", error);
        }
    },

    createCategory: async (payload) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/categories', payload);
            set((state) => ({ categories: [...state.categories, data], isLoading: false }));
            return true;
        } catch (err) {
            set({ error: err.message || 'Не вдалося створити категорію', isLoading: false });
            return false;
        }
    },

    updateCategory: async (id, payload) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.put(`/categories/${id}`, payload);
            set((state) => ({ categories: state.categories.map((c) => (c.id === id ? { ...c, ...data } : c)), isLoading: false }));
            return true;
        } catch (err) {
            set({ error: err.message || 'Не вдалося оновити категорію', isLoading: false });
            return false;
        }
    },

    deleteCategory: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await api.delete(`/categories/${id}`);
            set((state) => ({ categories: state.categories.filter((c) => c.id !== id), isLoading: false }));
            return true;
        } catch (err) {
            set({ error: err.message || 'Не вдалося видалити категорію', isLoading: false });
            return false;
        }
    }
}));

export default useCategoryStore;