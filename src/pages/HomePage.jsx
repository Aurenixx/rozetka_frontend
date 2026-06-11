// src/pages/HomePage.jsx
import { useEffect } from "react";
import useProductStore from "../stores/productStore";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
    const { items, isLoading, fetchProducts } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return (
        <div className="home-page">
            <div className="catalog-container">
                <h1>Каталог товарів</h1>

                {isLoading ? (
                    <h2 className="loading-title">Завантаження...</h2>
                ) : (
                    <div className="products-grid">
                        {items.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}