// src/pages/admin/EditProductPage.jsx
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useProductStore from "../../stores/productStore";

export default function EditProductPage() {
    const navigate = useNavigate();
    const { id } = useParams(); // Витягуємо ID з URL-адреси
    const { items, updateProduct, isLoading, error } = useProductStore();

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        categoryName: "",
        mainImageUrl: ""
    });

    // Підтягуємо дані існуючого товару, коли сторінка відкривається
    useEffect(() => {
        const productToEdit = items.find((item) => item.id.toString() === id);
        if (productToEdit) {
            setFormData({
                name: productToEdit.name,
                price: productToEdit.price,
                categoryName: productToEdit.categoryName,
                mainImageUrl: productToEdit.mainImageUrl || ""
            });
        }
    }, [id, items]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Викликаємо функцію оновлення зі стору (її треба буде туди додати)
        const success = await updateProduct(id, formData);
        if (success) {
            navigate("/admin");
        }
    };

    const inputStyle = {
        width: "100%", padding: "12px", borderRadius: "8px",
        border: "1px solid #2a2a4a", backgroundColor: "#1a1a2e",
        color: "white", marginBottom: "20px", fontSize: "16px", boxSizing: "border-box"
    };

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto", backgroundColor: "#1a1a2e", padding: "30px", borderRadius: "12px", border: "1px solid #2a2a4a" }}>
            <h1 style={{ marginTop: 0, marginBottom: "25px", fontSize: "28px" }}>Редагувати товар</h1>
            
            {error && <div style={{ color: "#ff4d4f", marginBottom: "15px" }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Назва товару</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} style={inputStyle} />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Ціна (₴)</label>
                <input type="number" name="price" required min="0" value={formData.price} onChange={handleChange} style={inputStyle} />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Категорія</label>
                <select name="categoryName" required value={formData.categoryName} onChange={handleChange} style={inputStyle}>
                    <option value="" disabled>Оберіть категорію...</option>
                    <option value="Смартфони">Смартфони</option>
                    <option value="Комп'ютери">Комп'ютери</option>
                    <option value="Аксесуари">Аксесуари</option>
                </select>

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Посилання на фото (URL)</label>
                <input type="url" name="mainImageUrl" value={formData.mainImageUrl} onChange={handleChange} style={inputStyle} />

                <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                    <button type="button" onClick={() => navigate("/admin")} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #2a2a4a", backgroundColor: "transparent", color: "white", cursor: "pointer", fontWeight: "bold" }}>Скасувати</button>
                    <button type="submit" disabled={isLoading} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#007bff", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontWeight: "bold" }}>
                        {isLoading ? "Оновлення..." : "Зберегти зміни"}
                    </button>
                </div>
            </form>
        </div>
    );
}