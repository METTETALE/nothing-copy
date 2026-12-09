import ProductsHero from "../components/products/productsHero";
import ProductCard from "../components/products/productCard";
import Total from "../components/products/total";
import './products.css';

const products = await fetch('http://localhost:3001/products').then(res => res.json());

const category = decodeURIComponent(window.location.pathname.split('/')[2] ?? '');

let currentCategoryProducts = [];
if (category === "audio") {
    currentCategoryProducts = products.filter(product => ["écouteurs", "casque"].includes(product.category));
} else {
    currentCategoryProducts = products.filter(product => product.category === category);
}

function Products() {
    return (
        <>
            <head>
                <title>{`${category.toUpperCase()} | Nothing | FR`}</title>
            </head>
            <ProductsHero category={category} />
            <main>
                <section className="bg-primary grid grid-cols-3 gap-1 justify-center items-center w-screen" id="products">
                    {currentCategoryProducts.map(product => (
                        <ProductCard key={product.name} product={product} />
                    ))}
                </section>
                <Total products={currentCategoryProducts} />
            </main>
        </>
    );
}

export default Products;