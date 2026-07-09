import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function ProfilePage() {
    const { customer, logout, updateProfile, isLoading } = useAuthStore();
    const navigate = useNavigate();

    // Стан, який визначає, чи відкрита зараз форма редагування
    const [isEditing, setIsEditing] = useState(false);

    // Стан для зберігання введених даних
    const [formData, setFormData] = useState({
        firstName: customer?.firstName || "",
        lastName: customer?.lastName || "",
        phoneNumber: customer?.phoneNumber || ""
    });

    if (!customer) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h2>Ви не авторизовані</h2>
                <button onClick={() => navigate("/login")}>Перейти до входу</button>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        const success = await updateProfile(formData);
        if (success) {
            setIsEditing(false); // Закриваємо форму після успішного збереження
        }
    };

    return (
        <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2>Особистий кабінет</h2>

            <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "8px", marginTop: "20px" }}>
                <h3 style={{ marginTop: 0 }}>Мої дані</h3>

                {isEditing ? (
                    // Режим редагування (Форма)
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Ім'я" style={{ padding: "8px" }} />
                        <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Прізвище" style={{ padding: "8px" }} />
                        <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Телефон" style={{ padding: "8px" }} />

                        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                            <button onClick={handleSave} disabled={isLoading} style={{ padding: "8px 15px", background: "#28a745", color: "white", border: "none", borderRadius: "4px" }}>
                                {isLoading ? "Збереження..." : "Зберегти"}
                            </button>
                            <button onClick={() => setIsEditing(false)} style={{ padding: "8px 15px", background: "#ccc", border: "none", borderRadius: "4px" }}>
                                Скасувати
                            </button>
                        </div>
                    </div>
                ) : (
                    // Режим перегляду
                    <div>
                        <p><strong>Ім'я:</strong> {customer.firstName} {customer.lastName}</p>
                        <p><strong>Email:</strong> {customer.email}</p>
                        <p><strong>Телефон:</strong> {customer.phoneNumber || "Не вказано"}</p>

                        <button onClick={() => setIsEditing(true)} style={{ padding: "8px 15px", marginTop: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                            Редагувати профіль
                        </button>
                    </div>
                )}
            </div>

            <div style={{ marginTop: "30px" }}>
                <button onClick={handleLogout} style={{ padding: "10px 20px", background: "#ff4d4f", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    Вийти з акаунту
                </button>
            </div>
        </div>
    );
}