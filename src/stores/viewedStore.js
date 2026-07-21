import { create } from "zustand";

const useViewedStore = create((set) => ({
    viewedItems: [],
    isLoading: false,

    fetchViewedProducts: async () => {
        set({ isLoading: true });
        try {
            // Тут може бути ваш фетч до API або читання з localStorage
            // Наприклад: const response = await fetch('/api/viewed');
            set({ viewedItems: [], isLoading: false });
        } catch (error) {
            set({ isLoading: false });
        }
    },

    removeViewedItem: (id) => set((state) => ({
        viewedItems: state.viewedItems.filter(item => item.id !== id)
    })),

    clearAllViewed: () => set({ viewedItems: [] }),
}));

export default useViewedStore;