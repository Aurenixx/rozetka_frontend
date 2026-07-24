import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useProductStore from "../../stores/productStore";

export default function AdminProductsPage() {
    // Отримуємо дані та функції зі стору
    const { items, isLoading, fetchProducts, deleteProduct } = useProductStore();

    // Ініціалізуємо хук для навігації між сторінками
    const navigate = useNavigate();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // --- ФУНКЦІЇ ОБРОБКИ КЛІКІВ ---

    const handleAddProduct = () => {
        // Переходимо на сторінку створення товару
        navigate("/admin/create");
    };

    const handleEditProduct = (id) => {
        // Переходимо на сторінку редагування конкретного товару
        navigate(`/admin/edit/${id}`);
    };

    const handleDeleteProduct = async (id) => {
        // Виводимо вікно підтвердження перед видаленням
        const isConfirmed = window.confirm("Ви впевнені, що хочете видалити цей товар?");

        if (isConfirmed) {
            try {
                if (deleteProduct) {
                    await deleteProduct(id);
                    console.log("✅ Товар успішно видалено!");

                    // Оновлюємо список товарів після видалення, щоб він зник з екрану
                    fetchProducts();
                } else {
                    console.warn("⚠️ Функція deleteProduct не знайдена у useProductStore. Додайте її туди!");
                }
            } catch (error) {
                console.error("❌ Помилка при видаленні:", error);
            }
        }
    };

    // --- ІНТЕРФЕЙС (JSX) ---

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
                <h1 style={{ margin: 0, fontSize: "30px", color: "#f8fafc", textShadow: "0 2px 8px rgba(0,0,0,0.35)" }}>Управління товарами</h1>
                <button
                    onClick={handleAddProduct}
                    style={{
                        backgroundColor: "#28a745", color: "white", border: "none",
                        padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold"
                    }}
                >
                    + Додати товар
                </button>
            </div>

            {isLoading ? (
                <h2 style={{ color: "#a8b2d1" }}>Завантаження...</h2>
            ) : (
                <div style={{ backgroundColor: "#1a1a2e", borderRadius: "12px", border: "1px solid #2a2a4a", overflow: "hidden" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead style={{ backgroundColor: "#2a2a4a", color: "#a8b2d1" }}>
                            <tr>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>ID</th>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>Фото</th>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>Назва</th>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>Категорія</th>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>Ціна</th>
                                <th style={{ padding: "15px", borderBottom: "1px solid #3a3a5a" }}>Дії</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((product) => (
                                <tr key={product.id} style={{ borderBottom: "1px solid #2a2a4a", transition: "background 0.2s" }}>
                                    <td style={{ padding: "15px", color: "#a8b2d1" }}>{product.id}</td>
                                    <td style={{ padding: "15px" }}>
                                        <img
                                            src={product.mainImageUrl || "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=150&auto=format&fit=crop"}
                                            alt={product.name}
                                            style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "6px" }}
                                        />
                                    </td>
                                    <td style={{ padding: "15px", color: "#f8fafc", fontWeight: "bold" }}>{product.name}</td>
                                    <td style={{ padding: "15px", color: "#a8b2d1" }}>{product.categoryName}</td>
                                    <td style={{ padding: "15px", color: "#ff4d4f", fontWeight: "bold" }}>{product.price} ₴</td>
                                    <td style={{ padding: "15px" }}>
                                        <button
                                            onClick={() => handleEditProduct(product.id)}
                                            style={{ backgroundColor: "#007bff", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", marginRight: "8px", cursor: "pointer" }}
                                        >
                                            Редагувати
                                        </button>
                                        <button
                                            onClick={() => handleDeleteProduct(product.id)}
                                            style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                                        >
                                            Видалити
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
