import { create } from "zustand";

const useCartStore = create((set) => ({
    cartItems: [], // Масив товарів у кошику. Формат: { product: {...}, quantity: 1 }

    // Додавання товару в кошик
    addToCart: (product) => set((state) => {
        // Перевіряємо, чи є вже такий товар у кошику
        const existingItem = state.cartItems.find(item => item.product.id === product.id);

        if (existingItem) {
            // Якщо є — просто збільшуємо кількість на 1
            return {
                cartItems: state.cartItems.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            };
        }

        // Якщо немає — додаємо новий товар з кількістю 1
        return { cartItems: [...state.cartItems, { product, quantity: 1 }] };
    }),

    // Видалення товару з кошика
    removeFromCart: (productId) => set((state) => ({
        cartItems: state.cartItems.filter(item => item.product.id !== productId)
    })),

    // Очищення кошика (знадобиться після успішного замовлення)
    clearCart: () => set({ cartItems: [] })
}));

export default useCartStore;