import './categorieArticle.css';

function CategorieArticle({ imgSrc, category }) {
    return (
        <article className="product flex flex-col">
            <a href={`/products/${category}`}>
                <img src={imgSrc} alt={category} />
                <p>
                    <span className=" uppercase font-ntype82 text-grey underline">{category}</span>
                    <span className="font-ndot-bold text-grey">&rarr;</span>
                </p>
            </a>
        </article>
    )
}

export default CategorieArticle;