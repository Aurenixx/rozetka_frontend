import { create } from "zustand";
// import api from "../api/axios"; // Поки закоментовано, бо використовуємо заглушки

const useProductStore = create((set) => ({
    items: [],
    selectedProduct: null, // Додали стан для одного товару
    isLoading: false,
    error: null,

    fetchProducts: async () => {
        set({ isLoading: true, error: null });
        try {
            const mockData = [
                { id: 1, name: "iPhone 15 Pro 256GB", price: 42999.00, categoryName: "Смартфони", mainImageUrl: "https://placehold.co/400x500/222222/FFF?text=iPhone+15+Pro" },
                { id: 2, name: "Samsung Galaxy S24", price: 36999.00, categoryName: "Смартфони", mainImageUrl: "https://placehold.co/400x500/222222/FFF?text=Samsung+S24" }
            ];
            setTimeout(() => { set({ items: mockData, isLoading: false }); }, 500);
        } catch (err) {
            set({ error: "Не вдалося завантажити товари", isLoading: false });
        }
    },

    // НОВИЙ МЕТОД: Завантаження одного товару за ID
    fetchProductById: async (id) => {
        set({ isLoading: true, error: null, selectedProduct: null });
        try {
            // Імітація запиту до бекенду (api.get(`/products/${id}`))
            const mockProduct = {
                id: Number(id),
                name: id === "1" ? "iPhone 15 Pro 256GB" : "Samsung Galaxy S24",
                description: "Флагманський смартфон з чудовою камерою та потужним процесором. Ідеально підходить для будь-яких завдань.",
                price: id === "1" ? 42999.00 : 36999.00,
                brand: id === "1" ? "Apple" : "Samsung",
                categoryName: "Смартфони",
                mainImageUrl: id === "1" ? "https://placehold.co/400x500/222222/FFF?text=iPhone+15+Pro" : "https://placehold.co/400x500/222222/FFF?text=Samsung+S24"
            };

            setTimeout(() => { set({ selectedProduct: mockProduct, isLoading: false }); }, 500);
        } catch (err) {
            set({ error: "Товар не знайдено", isLoading: false });
        }
    },
}));

export default useProductStore;