import { useEffect } from "react";
import useCustomerStore from "../../stores/customerStore";

export default function AdminUsersPage() {
    const { users, isLoading, error, fetchUsers } = useCustomerStore();

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", gap: "16px" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "30px", color: "#f8fafc", textShadow: "0 2px 8px rgba(0,0,0,0.35)" }}>Користувачі</h1>
                    <p style={{ margin: "6px 0 0", color: "#cbd5e1" }}>Переглядайте всіх зареєстрованих клієнтів.</p>
                </div>
            </div>

            {error && (
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "#7f1d1d", borderRadius: "10px", color: "#fecaca" }}>
                    {error}
                </div>
            )}

            {isLoading ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#a8b2d1" }}>Завантаження користувачів...</div>
            ) : users.length === 0 ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#e2e8f0" }}>Користувачів поки немає.</div>
            ) : (
                <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid #334155" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead style={{ backgroundColor: "#1f2937", color: "#cbd5e1" }}>
                            <tr>
                                <th style={thStyle}>ID</th>
                                <th style={thStyle}>Ім'я</th>
                                <th style={thStyle}>Email</th>
                                <th style={thStyle}>Роль</th>
                                <th style={thStyle}>Дата створення</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} style={{ borderTop: "1px solid #334155" }}>
                                    <td style={tdStyle}>{user.id}</td>
                                    <td style={tdStyle}>{user.firstName} {user.lastName}</td>
                                    <td style={tdStyle}>{user.email}</td>
                                    <td style={tdStyle}>{user.role}</td>
                                    <td style={tdStyle}>{new Date(user.createdAt).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const thStyle = {
    padding: "14px 16px",
    textAlign: "left",
    fontSize: "14px",
    color: "#cbd5e1",
};

const tdStyle = {
    padding: "14px 16px",
    verticalAlign: "top",
    color: "#e2e8f0",
};
