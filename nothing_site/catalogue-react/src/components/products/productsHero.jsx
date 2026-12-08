function ProductsHero({ category }) {
    return (
        <section id="hero" className="h-quarter-screen flex justify-center items-center text-primary">
            <h1 className="uppercase font-ndot-bold text-secondary">{category}</h1>
        </section>
    );
}

export default ProductsHero;