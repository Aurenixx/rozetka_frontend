// src/stores/categoryStore.js
import { create } from 'zustand';

const useCategoryStore = create((set) => ({
    categories: [],
    isLoading: false,
    error: null,

    // Функція для отримання списку категорій з бекенда
    fetchCategories: async () => {
        set({ isLoading: true, error: null });
        try {
            // Заміни URL на той, де крутиться твій бекенд (наприклад, http://localhost:8080/api/categories)
            const response = await fetch('/api/categories', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    // Якщо бекенд вимагає токен для GET-запиту, його треба додати сюди:
                    // 'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (!response.ok) throw new Error('Не вдалося завантажити категорії');

            const data = await response.json();
            set({ categories: data, isLoading: false });
        } catch (error) {
            set({ error: error.message, isLoading: false });
            console.error("Помилка fetchCategories:", error);
        }
    }
}));

export default useCategoryStore;