import ProductsHero from "../components/products/productsHero";
import ProductCard from "../components/products/productCard";
import './products.css';

const products = [
    {
        name: "Ear (3A)",
        price: "99",
        category: "écouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/product-thumbnail-black.png?v=1783318512"
    },
    {
        name: "Ear (3)",
        price: "149",
        category: "écouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Ear3-white_9c7c5465-3f29-4bb9-a438-7883444a6bad.png"
    },
    {
        name: "Phone (4a)",
        price: "399",
        category: "téléphones",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Phone-4a-Black.png"
    },
    {
        name: "Ear (open)",
        price: "149",
        category: "écouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/0000s_0028_Ear-_open_-white.png"
    }
];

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
            </main>
        </>
    );
}

export default Products;