const products = [
    {
        name: "Ear (3A)",
        price: "99",
        category: "ecouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/product-thumbnail-black.png?v=1783318512"
    },
    {
        name: "Ear (3)",
        price: "149",
        category: "ecouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Ear3-white_9c7c5465-3f29-4bb9-a438-7883444a6bad.png"
    },
    {
        name: "Phone (4a)",
        price: "399",
        category: "phones",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/Phone-4a-Black.png"
    },
    {
        name: "Ear (open)",
        price: "149",
        category: "ecouteurs",
        image: "https://cdn.shopify.com/s/files/1/0585/5258/2321/files/0000s_0028_Ear-_open_-white.png"
    }
];

const ecouteurs = products.filter(product => product.category === "ecouteurs");
const casques = products.filter(product => product.category === "casque");
const phones = products.filter(product => product.category === "phones");
const cmf = products.filter(product => product.category === "cmf");
const audio = [...ecouteurs, ...casques];
const montres = products.filter(product => product.category === "montres");

const categories = {
    "ecouteurs": ecouteurs,
    "casque": casques,
    "phones": phones,
    "cmf": cmf,
    "audio": audio,
    "montres": montres
}

const productContainer = document.getElementById("products");
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");

let filteredProducts = categories[category] || products;

productContainer.innerHTML = filteredProducts.map(product => `
    <article>
        <a href="#" class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div>
                <p class="font-ndot-bold">${product.name}</p>
                <p class="font-ntype82">€${product.price}</p>
            </div>
        </a>
    </article>
`).join("");