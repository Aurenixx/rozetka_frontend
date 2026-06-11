// src/stores/orderStore.js
import { create } from "zustand";

const useOrderStore = create((set) => ({
    orders: [],
    isLoading: false,
    error: null,

    createOrder: async (deliveryAddress, items, comment = "") => {
        set({ isLoading: true, error: null });
        try {
            const mockOrder = {
                id: Math.floor(Math.random() * 10000),
                status: "Нове",
                deliveryAddress,
                comment,
                date: new Date().toLocaleDateString("uk-UA")
            };

            await new Promise(resolve => setTimeout(resolve, 800));

            set((state) => ({ orders: [mockOrder, ...state.orders], isLoading: false }));
            return mockOrder;
        } catch (err) {
            set({ error: "Помилка оформлення замовлення", isLoading: false });
            return null;
        }
    },

    // НОВИЙ МЕТОД: Завантаження історії замовлень
    fetchMyOrders: async () => {
        set({ isLoading: true, error: null });
        try {
            await new Promise(resolve => setTimeout(resolve, 600));

            // Імітуємо старі замовлення, якщо масив порожній
            set((state) => {
                if (state.orders.length > 0) return { isLoading: false }; // Якщо вже є створені замовлення під час сесії, залишаємо їх

                return {
                    orders: [
                        { id: 4512, status: "Доставлено", deliveryAddress: "Відділення НП №1", date: "10.05.2026" },
                        { id: 4899, status: "Відправлено", deliveryAddress: "Відділення НП №5", date: "01.06.2026" }
                    ],
                    isLoading: false
                };
            });
        } catch (err) {
            set({ error: "Не вдалося завантажити замовлення", isLoading: false });
        }
    }
}));

export default useOrderStore;