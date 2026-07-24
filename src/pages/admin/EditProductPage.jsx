// src/pages/admin/EditProductPage.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useProductStore from "../../stores/productStore";
import useCategoryStore from "../../stores/categoryStore";

export default function EditProductPage() {
    const navigate = useNavigate();
    const { id } = useParams(); // Витягуємо ID з URL-адреси
    const { items, updateProduct, isLoading, error } = useProductStore();
    const { categories, fetchCategories } = useCategoryStore();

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

    // Підтягуємо дані існуючого товару, коли сторінка відкривається
    useEffect(() => {
        if (!categories || categories.length === 0) {
            fetchCategories();
        }

        const productToEdit = items.find((item) => item.id.toString() === id);
        if (productToEdit) {
            const existingCategoryId = productToEdit.categoryId || productToEdit.category?.id || productToEdit.category?._id;
            setFormData({
                name: productToEdit.name,
                price: productToEdit.price,
                brand: productToEdit.brand || "",
                stock: productToEdit.stock != null ? String(productToEdit.stock) : "",
                categoryId: existingCategoryId ? String(existingCategoryId) : "",
                categoryName: productToEdit.categoryName,
                mainImageUrl: productToEdit.mainImageUrl || ""
            });
            // show existing image as filename if possible
            if (productToEdit.mainImageUrl) {
                try {
                    const url = productToEdit.mainImageUrl;
                    const name = url.startsWith("data:") ? "current-image" : url.split("/").pop();
                    setImageFileName(name);
                } catch (e) {
                    // ignore
                }
            } else {
                setImageFileName("");
            }
        }
    }, [id, items]);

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
            [name]: name === "price" ? Number(value) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const productToEdit = items.find((item) => item.id.toString() === id) || {};

        let payload;
        if (selectedFile) {
            payload = new FormData();
            payload.append("id", String(productToEdit.id));
            payload.append("name", formData.name || productToEdit.name);
            payload.append("price", String(formData.price !== "" && formData.price != null ? Number(formData.price) : productToEdit.price));
            payload.append("brand", formData.brand || productToEdit.brand);
            payload.append("stock", String(formData.stock !== "" && formData.stock != null ? Number(formData.stock) : productToEdit.stock));
            payload.append("categoryId", String(formData.categoryId ? (Number(formData.categoryId) || formData.categoryId) : productToEdit.categoryId));
            payload.append("categoryName", formData.categoryName || productToEdit.categoryName);
            payload.append("description", (formData.description ?? productToEdit.description) || "");
            payload.append("mainImage", selectedFile);
        } else {
            payload = {
                // keep id
                ...(productToEdit || {}),
                // apply changed fields only when provided; otherwise keep previous
                name: formData.name || productToEdit.name,
                price: formData.price !== "" && formData.price != null ? Number(formData.price) : productToEdit.price,
                brand: formData.brand || productToEdit.brand,
                stock: formData.stock !== "" && formData.stock != null ? Number(formData.stock) : productToEdit.stock,
                categoryId: formData.categoryId ? (Number(formData.categoryId) || formData.categoryId) : productToEdit.categoryId,
                categoryName: formData.categoryName || productToEdit.categoryName,
                description: formData.description ?? productToEdit.description,
                mainImageUrl: formData.mainImageUrl || productToEdit.mainImageUrl,
            };
        }

        const success = await updateProduct(id, payload);
        if (success) {
            navigate("/admin");
        }
    };

    const inputStyle = {
        width: "100%", padding: "14px", borderRadius: "10px",
        border: "1px solid #4b5563", backgroundColor: "#111827",
        color: "white", marginBottom: "20px", fontSize: "16px", boxSizing: "border-box"
    };

    return (
        <div style={{ maxWidth: "680px", margin: "0 auto", backgroundColor: "#0f172a", padding: "32px", borderRadius: "18px", border: "1px solid #334155", boxShadow: "0 20px 60px rgba(15, 23, 42, 0.35)" }}>
            <h1 style={{ marginTop: 0, marginBottom: "24px", fontSize: "32px", color: "#f8fafc" }}>Редагувати товар</h1>
            
            {error && <div style={{ color: "#ff4d4f", marginBottom: "15px" }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Назва товару</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} style={inputStyle} />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Ціна (₴)</label>
                <input type="number" name="price" required min="0" value={formData.price} onChange={handleChange} style={inputStyle} />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Бренд</label>
                <input type="text" name="brand" required value={formData.brand} onChange={handleChange} style={inputStyle} placeholder="Наприклад: Logitech" />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Кількість на складі</label>
                <input type="number" name="stock" required min="0" value={formData.stock} onChange={handleChange} style={inputStyle} placeholder="Наприклад: 10" />

                <label style={{ display: "block", marginBottom: "8px", color: "#a8b2d1" }}>Категорія</label>
                <select name="categoryId" required value={formData.categoryId} onChange={handleChange} style={inputStyle}>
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
                    <button type="button" onClick={() => navigate("/admin")} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #2a2a4a", backgroundColor: "transparent", color: "white", cursor: "pointer", fontWeight: "bold" }}>Скасувати</button>
                    <button type="submit" disabled={isLoading} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#007bff", color: "white", cursor: isLoading ? "not-allowed" : "pointer", fontWeight: "bold" }}>
                        {isLoading ? "Оновлення..." : "Зберегти зміни"}
                    </button>
                </div>
            </form>
        </div>
    );
}