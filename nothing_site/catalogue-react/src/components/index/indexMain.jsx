import CategorieArticle from '../categorieArticle.jsx';
import useApi from "../../composables/useApi";

import './indexMain.css';

function IndexMain() {
    const { data: categories } = useApi("http://localhost:3001/categories");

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
                        {categories?.map(category => (
                            <CategorieArticle
                                imgSrc={category.imgSrc}
                                category={category.category}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default IndexMain;