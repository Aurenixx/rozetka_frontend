import { useEffect } from "react";
import useProductStore from "../../stores/productStore";

export default function AdminProductsPage() {
    // Отримуємо дані та функції зі стору (додав deleteProduct про всяк випадок)
    const { items, isLoading, fetchProducts, deleteProduct } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // --- ФУНКЦІЇ ОБРОБКИ КЛІКІВ ---

    const handleAddProduct = () => {
        console.log("✅ Клік спрацював: Додати товар");
        // Тут в майбутньому буде логіка відкриття форми додавання
    };

    const handleEditProduct = (id) => {
        console.log("✅ Клік спрацював: Редагувати товар з ID", id);
        // Тут в майбутньому буде логіка переходу на сторінку редагування
    };

    const handleDeleteProduct = async (id) => {
        console.log("✅ Клік спрацював: Видалити товар з ID", id);

        // Виводимо вікно підтвердження перед видаленням
        const isConfirmed = window.confirm("Ви впевнені, що хочете видалити цей товар?");

        if (isConfirmed) {
            console.log("🗑️ Користувач підтвердив видалення ID", id);
            try {
                // Якщо у вашому сторі є функція deleteProduct, вона виконається тут
                if (deleteProduct) {
                    await deleteProduct(id);
                    console.log("Товар успішно видалено зі стору!");
                    // fetchProducts(); // Розкоментуйте цю лінію, якщо список не оновлюється автоматично після видалення
                } else {
                    console.warn("⚠️ Функція deleteProduct не знайдена у useProductStore. Додайте її туди!");
                }
            } catch (error) {
                console.error("❌ Помилка при видаленні:", error);
            }
        } else {
            console.log("Відміна видалення");
        }
    };

    // --- ІНТЕРФЕЙС (JSX) ---

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
                <h1 style={{ margin: 0, fontSize: "28px" }}>Управління товарами</h1>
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
                                    <td style={{ padding: "15px", fontWeight: "bold" }}>{product.name}</td>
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