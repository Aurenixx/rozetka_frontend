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
,
    // Admin: fetch all orders
    fetchAdminOrders: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.get("/orders/all");
            set({ orders: Array.isArray(data) ? data : (data.items || []), isLoading: false });
        } catch (err) {
            set({ error: "Не вдалося завантажити замовлення", isLoading: false });
        }
    },

    updateOrderStatus: async (orderId, status) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.patch(`/orders/${orderId}/status`, { status });
            set((state) => ({ orders: state.orders.map((o) => (o.id === orderId ? { ...o, ...data } : o)), isLoading: false }));
            return true;
        } catch (err) {
            set({ error: "Не вдалося оновити статус", isLoading: false });
            return false;
        }
    }
}));

export default useOrderStore;
