import { useEffect, useState } from "react";
import useCategoryStore from "../../stores/categoryStore";

const emptyForm = () => ({
    name: "",
    description: "",
    parentCategoryId: "",
});

export default function AdminCategoriesPage() {
    const { categories, isLoading, error, fetchCategories, createCategory, updateCategory, deleteCategory } = useCategoryStore();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState(emptyForm());
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const resetForm = () => {
        setEditingCategory(null);
        setFormData(emptyForm());
        setIsFormOpen(false);
        setMessage("");
    };

    const openCreateForm = () => {
        setEditingCategory(null);
        setFormData(emptyForm());
        setMessage("");
        setIsFormOpen(true);
    };

    const openEditForm = (category) => {
        setEditingCategory(category);
        setFormData({
            name: category.name,
            description: category.description || "",
            parentCategoryId: category.parentCategoryId ?? "",
        });
        setMessage("");
        setIsFormOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            name: formData.name,
            description: formData.description || null,
            parentCategoryId: formData.parentCategoryId ? Number(formData.parentCategoryId) : null,
        };

        const success = editingCategory
            ? await updateCategory(editingCategory.id, payload)
            : await createCategory(payload);

        if (success) {
            await fetchCategories();
            resetForm();
            setMessage(editingCategory ? "Категорію оновлено." : "Категорію створено.");
        } else {
            setMessage("Не вдалося зберегти категорію.");
        }
    };

    const handleDelete = async (category) => {
        if (!window.confirm(`Видалити категорію "${category.name}"?`)) {
            return;
        }

        const success = await deleteCategory(category.id);
        if (success) {
            setMessage("Категорію видалено.");
        }
    };

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", gap: "16px" }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: "30px", color: "#f8fafc", textShadow: "0 2px 8px rgba(0,0,0,0.35)" }}>Управління категоріями</h1>
                    <p style={{ margin: "6px 0 0", color: "#cbd5e1" }}>Додавайте, редагуйте і видаляйте категорії.</p>
                </div>
                <button
                    type="button"
                    onClick={openCreateForm}
                    style={{ backgroundColor: "#28a745", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}
                >
                    + Нова категорія
                </button>
            </div>

            {message && (
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "#111827", borderRadius: "10px", color: "#e2e8f0" }}>
                    {message}
                </div>
            )}

            {error && (
                <div style={{ marginBottom: "16px", padding: "12px", backgroundColor: "#7f1d1d", borderRadius: "10px", color: "#fecaca" }}>
                    {error}
                </div>
            )}

            {isFormOpen && (
                <div style={{ marginBottom: "24px", padding: "20px", borderRadius: "12px", backgroundColor: "#111827", border: "1px solid #334155" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                        <h2 style={{ margin: 0 }}>{editingCategory ? "Редагувати категорію" : "Додати категорію"}</h2>
                        <button type="button" onClick={resetForm} style={{ background: "transparent", color: "#fff", border: "1px solid #475569", padding: "8px 12px", borderRadius: "7px", cursor: "pointer" }}>
                            Закрити
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
                        <label>
                            <div style={{ marginBottom: "6px", color: "#cbd5e1" }}>Назва</div>
                            <input name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />
                        </label>
                        <label>
                            <div style={{ marginBottom: "6px", color: "#cbd5e1" }}>Опис</div>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" style={{ ...inputStyle, resize: "vertical" }} />
                        </label>
                        <label>
                            <div style={{ marginBottom: "6px", color: "#cbd5e1" }}>Батьківська категорія</div>
                            <select name="parentCategoryId" value={formData.parentCategoryId} onChange={handleChange} style={inputStyle}>
                                <option value="">Немає</option>
                                {categories
                                    .filter((category) => !editingCategory || category.id !== editingCategory.id)
                                    .map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                            </select>
                        </label>
                        <div style={{ display: "flex", gap: "12px" }}>
                            <button type="button" onClick={resetForm} style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #475569", backgroundColor: "transparent", color: "white", cursor: "pointer" }}>
                                Скасувати
                            </button>
                            <button type="submit" style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "none", backgroundColor: "#2563eb", color: "white", cursor: "pointer" }}>
                                Зберегти
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {isLoading ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#a8b2d1" }}>Завантаження категорій...</div>
            ) : categories.length === 0 ? (
                <div style={{ padding: "20px", backgroundColor: "#111827", borderRadius: "12px", color: "#e2e8f0" }}>Категорій поки немає.</div>
            ) : (
                <div style={{ overflowX: "auto", borderRadius: "12px", border: "1px solid #334155" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead style={{ backgroundColor: "#1f2937", color: "#cbd5e1" }}>
                            <tr>
                                <th style={thStyle}>ID</th>
                                <th style={thStyle}>Назва</th>
                                <th style={thStyle}>Батьківська</th>
                                <th style={thStyle}>Опис</th>
                                <th style={thStyle}>Дії</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((category) => (
                                <tr key={category.id} style={{ borderTop: "1px solid #334155" }}>
                                    <td style={tdStyle}>{category.id}</td>
                                    <td style={tdStyle}>{category.name}</td>
                                    <td style={tdStyle}>{categories.find((item) => item.id === category.parentCategoryId)?.name || "—"}</td>
                                    <td style={tdStyle}>{category.description || "—"}</td>
                                    <td style={tdStyle}>
                                        <button onClick={() => openEditForm(category)} style={actionButton}>Редагувати</button>
                                        <button onClick={() => handleDelete(category)} style={{ ...actionButton, backgroundColor: "#dc3545" }}>Видалити</button>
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

const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #475569",
    backgroundColor: "#0f172a",
    color: "white",
};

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

const actionButton = {
    marginRight: "8px",
    marginBottom: "6px",
    padding: "8px 12px",
    borderRadius: "7px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer",
};
