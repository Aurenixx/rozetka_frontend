import { useEffect } from "react";
import { useSearchParams } from "react-router-dom"; // Додали хук для URL
import useProductStore from "../stores/productStore";
import ProductCard from "../components/ProductCard";
import CategoryList from "../components/CategoryList";

export default function HomePage() {
    const { items, isLoading, fetchProducts } = useProductStore();
    const [searchParams] = useSearchParams();

    // Читаємо категорію з URL
    const categoryQuery = searchParams.get("category");

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Фільтруємо товари, якщо вибрана категорія
    const filteredItems = categoryQuery
        ? items.filter(item => item.categoryName === categoryQuery)
        : items;

    return (
        <div style={{ display: "flex", gap: "40px", maxWidth: "1200px", margin: "0 auto", padding: "30px 20px" }}>
            <aside style={{ width: "260px", flexShrink: 0 }}>
                <CategoryList />
            </aside>

            <main style={{ flex: 1 }}>
                <h1 style={{ color: "white", marginTop: 0, marginBottom: "25px", fontSize: "32px" }}>
                    {categoryQuery ? `Категорія: ${categoryQuery}` : "Каталог товарів"}
                </h1>

                {isLoading ? (
                    <h2 style={{ color: "#a8b2d1" }}>Завантаження...</h2>
                ) : filteredItems.length === 0 ? (
                    <h2 style={{ color: "#a8b2d1" }}>У цій категорії поки немає товарів.</h2>
                ) : (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                        gap: "25px",
                        alignItems: "stretch"
                    }}>
                        {filteredItems.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}