import { useParams } from "react-router";

import ProductsHero from "../components/products/productsHero";
import ProductCard from "../components/products/productCard";
import Total from "../components/products/total";
import useApi from "../composables/useApi";

import './products.css';

function Products() {

    const { category = '' } = useParams();

    let { data: products, loading, error } = useApi(`http://localhost:3001/products?category=${category}`);

    if (!category) return <p>No category specified</p>;
    if (products.length === 0) return <p>No products found for this category</p>;
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <title>{`${category.toUpperCase()} | ${document.title}`}</title>
            <ProductsHero category={category} />
            <main>
                <section className="bg-primary grid grid-cols-3 gap-1 justify-center items-center w-screen" id="products">
                    {products.map(product => (
                        <ProductCard key={product.name} product={product} />
                    ))}
                </section>
                <Total products={products} />
            </main>
        </>
    );
}

export default Products;