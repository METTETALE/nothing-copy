import './productCard.css';

function ProductCard({ product }) {
    return (
        <article>
            <a href="#" className="product-card">
                <img src={product.image} alt={product.name} />
                <div>
                    <p className="font-ndot-bold">{product.name}</p>
                    <p className="font-ntype82">€{product.price}</p>
                </div>
            </a>
        </article>
    )
}

export default ProductCard;