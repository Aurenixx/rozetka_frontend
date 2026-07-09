import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
    const defaultImage = "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=800&auto=format&fit=crop";
    const imageUrl = product.mainImageUrl ? product.mainImageUrl : defaultImage;

    return (
        <div style={{
            backgroundColor: '#1a1a2e',
            borderRadius: '12px',
            border: '1px solid #2a2a4a',
            display: 'flex',
            flexDirection: 'column',
            // ❌ height: '100%' - ПРИБРАНО. Grid сам розтягне картку завдяки alignItems: 'stretch'
            width: '100%',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>

                {/* ✅ Додано flexShrink: 0, щоб картинка ніколи не сплющувалась */}
                <div style={{ width: '100%', height: '220px', flexShrink: 0, overflow: 'hidden' }}>
                    <img
                        src={imageUrl}
                        alt={product.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block'
                        }}
                    />
                </div>

                {/* Текстовий блок картки */}
                <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    {product.categoryName && (
                        <p style={{ color: '#a8b2d1', fontSize: '13px', margin: '0 0 5px 0' }}>
                            {product.categoryName}
                        </p>
                    )}
                    <h3 style={{ color: 'white', fontSize: '16px', margin: '0 0 15px 0', lineHeight: '1.4' }}>
                        {product.name}
                    </h3>

                    {/* Нижня частина з ціною притиснута донизу */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 'auto'
                    }}>
                        <span style={{ color: '#ff4d4f', fontSize: '20px', fontWeight: 'bold' }}>
                            {product.price} ₴
                        </span>
                        <button style={{
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}>
                            Купити
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    );
}