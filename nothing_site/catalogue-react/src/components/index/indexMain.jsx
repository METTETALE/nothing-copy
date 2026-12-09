import CategorieArticle from '../categorieArticle.jsx';

import './indexMain.css';

function IndexMain() {
    return (
        <>
            <section className="screen bg-primary flex flex-col justify-center items-center pl-2" id="categories">
                <div className="grid grid-cols-2 justify-center items-center">
                    <h2 className="font-ndot-bold uppercase">
                        NYC,SEPT.2026
                    </h2>
                    <div>
                        <h3 className="font-ntype82 font-thin text-5xl">Une conversation à New York avec Kelela + Sage Elsesser
                        </h3>
                        <p className="font-thin text-grey">Au Rockefeller Center, pour le lancement du Headphone (1) Pro.</p>
                        <button className="font-ndot-bold text-sm uppercase secondary">Lire L'Interview &gt;</button>
                    </div>
                </div>
                <div>
                    <h2 className="font-ntype82 font-thin text-5xl">Achetez par catégorie</h2>
                    <div className="grid grid-cols-4">
                        <CategorieArticle
                            imgSrc="https://cdn.sanity.io/images/gtd4w1cq/production/5d9c0c7b4fb57a0b36ea19fea809acdc7d4e7c0b-1000x1000.webp"
                            category="écouteurs"
                        />
                        <CategorieArticle
                            imgSrc="https://cdn.sanity.io/images/gtd4w1cq/production/0039bedb58eeb1eb8ca5b3b3c9f108431de8be20-1000x1000.webp"
                            category="casque"
                        />
                        <CategorieArticle
                            imgSrc="https://cdn.sanity.io/images/gtd4w1cq/production/e9f0bd866dafffb3fb3fc5b3e0134240c4e3f47f-1000x1000.webp"
                            category="téléphones"
                        />
                        <CategorieArticle
                            imgSrc="https://cdn.sanity.io/images/gtd4w1cq/production/b6e221c969dc6513dca20e642b844b2ac523ef2c-1000x1000.webp"
                            category="cmf"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

export default IndexMain;