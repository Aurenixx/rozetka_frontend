// src/pages/LoginPage.jsx
import { useState } from "react";
// 👇 Ось тут ми додали імпорт Link!
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
        if (success) {
            navigate("/");
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2>Вхід в особистий кабінет</h2>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Пароль"
                    required
                    style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
                />

                {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

                <button type="submit" disabled={isLoading} style={{ padding: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    {isLoading ? "Завантаження..." : "Увійти"}
                </button>
            </form>

            <p className="auth-redirect" style={{ marginTop: "15px" }}>
                Ще не зареєстровані? <Link to="/register">Створити акаунт</Link>
            </p>
        </div>
    );
}