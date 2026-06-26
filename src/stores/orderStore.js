import { create } from "zustand";
import api from "../api/axios"; // 👈 ДОДАЛИ ІМПОРТ

const useOrderStore = create((set) => ({
    orders: [],
    isLoading: false,
    error: null,

    createOrder: async (deliveryAddress, items, comment = "") => {
        set({ isLoading: true, error: null });
        try {
            // Відправляємо реальне замовлення на бекенд
            const { data } = await api.post("/orders", { deliveryAddress, items, comment });
            set((state) => ({ orders: [data, ...state.orders], isLoading: false }));
            return data;
        } catch (err) {
            set({ error: "Помилка оформлення замовлення", isLoading: false });
            return null;
        }
    },

    fetchMyOrders: async () => {
        set({ isLoading: true, error: null });
        try {
            // Отримуємо історію замовлень користувача
            const { data } = await api.get("/orders");
            set({ orders: data, isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити замовлення", isLoading: false });
        }
    }
}));

export default useOrderStore;