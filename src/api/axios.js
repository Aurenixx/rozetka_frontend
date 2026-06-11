import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:5001/api",  // URL вашого бекенду
    headers: {
        "Content-Type": "application/json",
    },
});

// Автоматично дістаємо токен з localStorage і додаємо в заголовок Authorization
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Якщо зловили помилку 401 (токен протух), чистимо пам'ять і викидаємо на логін
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;