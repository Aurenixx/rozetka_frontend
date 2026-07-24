import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useProductStore from "../../stores/productStore";
import useCategoryStore from "../../stores/categoryStore";

export default function CreateProductPage() {
    const navigate = useNavigate();
    const { createProduct, isLoading, error } = useProductStore();
    const { categories, fetchCategories } = useCategoryStore();

    useEffect(() => {
        if (!categories || categories.length === 0) {
            fetchCategories();
        }
    }, [categories, fetchCategories]);

    // Локальний стейт для полів форми
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        brand: "",
        stock: "",
        categoryId: "",
        categoryName: "",
        mainImageUrl: ""
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedFileDataUrl, setSelectedFileDataUrl] = useState("");
    const [imageFileName, setImageFileName] = useState("");
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "categoryId") {
            const selectedCategory = categories?.find(
                (category) => String(category.id ?? category._id ?? category.name) === value
            );
            setFormData((prev) => ({
                ...prev,
                categoryId: value,
                categoryName: selectedCategory?.name || prev.categoryName,
            }));
            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: name === "price" || name === "stock" ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let payload;
        if (selectedFile) {
            payload = new FormData();
            payload.append("name", formData.name);
            payload.append("price", String(formData.price !== "" && formData.price != null ? Number(formData.price) : 0));
            payload.append("brand", formData.brand);
            payload.append("stock", String(formData.stock !== "" && formData.stock != null ? Number(formData.stock) : 0));
            payload.append("categoryId", String(formData.categoryId));
            payload.append("categoryName", formData.categoryName);
            payload.append("mainImage", selectedFile);
        } else {
            payload = {
                name: formData.name,
                price: formData.price !== "" && formData.price != null ? Number(formData.price) : undefined,
                brand: formData.brand,
                stock: formData.stock !== "" && formData.stock != null ? Number(formData.stock) : undefined,
                categoryId: formData.categoryId ? (Number(formData.categoryId) || formData.categoryId) : undefined,
                categoryName: formData.categoryName,
                mainImageUrl: formData.mainImageUrl || undefined,
            };
        }

        // Викликаємо функцію зі стору
        const success = await createProduct(payload);

        // Якщо товар успішно створено, повертаємося на сторінку списку товарів
        if (success) {
            navigate("/admin");
        }
    };

    const inputStyle = {
        width: "100%", padding: "14px", borderRadius: "10px",
        border: "1px solid #4b5563", backgroundColor: "#111827",
        color: "white", marginBottom: "20px", fontSize: "16px"
    };

    return (
        <div style={{ maxWidth: "680px", margin: "0 auto", backgroundColor: "#0f172a", padding: "32px", borderRadius: "18px", border: "1px solid #334155", boxShadow: "0 20px 60px rgba(15, 23, 42, 0.35)" }}>
            <h1 style={{ marginTop: 0, marginBottom: "24px", fontSize: "32px", color: "#f8fafc" }}>Додати новий товар</h1>

            {error && <div style={{ color: "#ff4d4f", marginBottom: "15px" }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Назва товару</label>
                <input
                    type="text" name="name" required
                    value={formData.name} onChange={handleChange}
                    style={inputStyle} placeholder="Наприклад: iPhone 15 Pro"
                />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Ціна (₴)</label>
                <input
                    type="number" name="price" required min="0"
                    value={formData.price} onChange={handleChange}
                    style={inputStyle} placeholder="Наприклад: 42999"
                />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Бренд</label>
                <input
                    type="text" name="brand" required
                    value={formData.brand} onChange={handleChange}
                    style={inputStyle} placeholder="Наприклад: Apple"
                />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Кількість на складі</label>
                <input
                    type="number" name="stock" required min="0"
                    value={formData.stock} onChange={handleChange}
                    style={inputStyle} placeholder="Наприклад: 10"
                />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Категорія</label>
                <select
                    name="categoryId" required
                    value={formData.categoryId} onChange={handleChange}
                    style={inputStyle}
                >
                    <option value="" disabled>Оберіть категорію...</option>
                    {categories && categories.length > 0 ? (
                        categories.map((category) => (
                            <option key={category.id ?? category._id ?? category.name} value={String(category.id ?? category._id ?? category.name)}>
                                {category.name}
                            </option>
                        ))
                    ) : (
                        <option value="" disabled>Категорії не знайдені</option>
                    )}
                </select>

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Посилання на фото (URL)</label>
                <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px", flexWrap: "wrap" }}>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        style={{ padding: "14px 18px", borderRadius: "12px", border: "1px solid #2563eb", backgroundColor: "#2563eb", color: "white", cursor: "pointer", fontWeight: "700", boxShadow: "0 10px 24px rgba(37, 99, 235, 0.3)" }}
                    >
                        Вибрати файл
                    </button>
                    <span style={{ color: "#e2e8f0", minWidth: "160px", wordBreak: "break-all" }}>{imageFileName || "Файл не вибрано"}</span>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setSelectedFile(file);
                    setImageFileName(file.name);
                    const reader = new FileReader();
                    reader.onload = () => setSelectedFileDataUrl(reader.result || "");
                    reader.readAsDataURL(file);
                }} style={{ display: "none" }} />
                {selectedFileDataUrl || formData.mainImageUrl ? (
                    <div style={{ marginTop: "12px", padding: "18px", borderRadius: "16px", backgroundColor: "#111827", border: "1px solid #334155" }}>
                        <div style={{ marginBottom: "10px", color: "#a8b2d1", fontWeight: 600 }}>Прев'ю зображення</div>
                        <img src={selectedFileDataUrl || formData.mainImageUrl} alt="preview" style={{ maxWidth: "100%", borderRadius: "14px", display: "block", border: "1px solid #1e293b" }} />
                    </div>
                ) : null}

                <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
                    <button
                        type="button"
                        onClick={() => navigate("/admin")}
                        style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #2a2a4a", backgroundColor: "transparent", color: "white", cursor: "pointer", fontWeight: "bold" }}
                    >
                        Скасувати
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#007bff", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontWeight: "bold" }}
                    >
                        {isLoading ? "Збереження..." : "Зберегти товар"}
                    </button>
                </div>
            </form>
        </div>
    );
}