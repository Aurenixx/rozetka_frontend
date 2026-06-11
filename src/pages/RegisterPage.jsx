// src/pages/RegisterPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function RegisterPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const { register, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Викликаємо метод реєстрації зі стору
        const success = await register(firstName, lastName, email, password, phoneNumber);
        if (success) {
            navigate("/"); // Після успішної реєстрації відправляємо на головну
        }
    };

    return (
        <div className="register-page">
            <h1>Реєстрація</h1>

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-group">
                    <label>Ім'я:</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        className="auth-input"
                    />
                </div>

                <div className="form-group">
                    <label>Прізвище:</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        className="auth-input"
                    />
                </div>

                <div className="form-group">
                    <label>Номер телефону:</label>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="auth-input"
                        placeholder="+380..."
                    />
                </div>

                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="auth-input"
                    />
                </div>

                <div className="form-group">
                    <label>Пароль:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="auth-input"
                    />
                </div>

                {error && <p className="error-text">{error}</p>}

                <button type="submit" disabled={isLoading} className="btn-submit">
                    {isLoading ? "Реєстрація..." : "Створити акаунт"}
                </button>
            </form>

            <p className="auth-redirect">
                Вже маєте акаунт? <Link to="/login">Увійдіть тут</Link>
            </p>
        </div>
    );
}