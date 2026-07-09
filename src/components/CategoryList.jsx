import { Link, useSearchParams } from "react-router-dom";

export default function CategoryList() {
    // Отримуємо поточний параметр категорії з URL
    const [searchParams] = useSearchParams();
    const currentCategory = searchParams.get("category");

    // Список категорій (можеш замінити на ті, що приходять з бекенду)
    const categories = [
        "Аксесуари", "Книги", "Комп'ютери", "Краса та догляд",
        "Одяг та взуття", "Смартфони", "Сумки та аксесуари"
    ];

    return (
        <div style={{ backgroundColor: '#1a1a2e', borderRadius: '12px', padding: '20px', border: '1px solid #2a2a4a' }}>
            <h3 style={{ color: 'white', marginTop: 0, marginBottom: '20px', textAlign: 'center' }}>
                Категорії товарів
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {/* Кнопка для скидання фільтру (Усі товари) */}
                <Link to="/" style={{
                    padding: '10px 15px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: !currentCategory ? 'white' : '#a8b2d1',
                    backgroundColor: !currentCategory ? '#2a2a4a' : 'transparent',
                    transition: 'all 0.2s'
                }}>
                    Усі товари
                </Link>

                {/* Генеруємо список категорій */}
                {categories.map(category => (
                    <Link key={category} to={`/?category=${encodeURIComponent(category)}`} style={{
                        padding: '10px 15px',
                        borderRadius: '8px',
                        textDecoration: 'none',
                        color: currentCategory === category ? 'white' : '#a8b2d1',
                        backgroundColor: currentCategory === category ? '#2a2a4a' : 'transparent',
                        transition: 'all 0.2s'
                    }}>
                        {category}
                    </Link>
                ))}
            </div>
        </div>
    );
}