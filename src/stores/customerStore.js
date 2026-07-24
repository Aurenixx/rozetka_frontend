import { create } from "zustand";
import api from "../api/axios";

const useCustomerStore = create((set) => ({
    users: [],
    isLoading: false,
    error: null,

    fetchUsers: async () => {
        set({ isLoading: true, error: null });
        const endpoints = ["/admin/users", "/customers", "/users"];
        for (const endpoint of endpoints) {
            try {
                const { data } = await api.get(endpoint);
                const users = Array.isArray(data) ? data : (data.items || data.users || []);
                if (users.length > 0) {
                    set({ users, isLoading: false });
                    return;
                }
            } catch (err) {
                // continue to next endpoint
            }
        }
        set({ error: "Не вдалося завантажити користувачів", isLoading: false });
    }
}));

export default useCustomerStore;
