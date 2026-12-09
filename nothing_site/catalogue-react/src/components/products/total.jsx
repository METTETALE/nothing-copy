function Total({ products }) {
    let total = products.reduce((total, product) => total + product.price, 0);
    return (
        <div>
            €{total}
        </div>
    );
}

export default Total;