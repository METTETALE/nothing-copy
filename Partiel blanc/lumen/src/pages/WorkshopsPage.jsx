// À réaliser pendant l’épreuve : page WorkshopsPage.
// Les données et callbacks arrivent depuis le parent commun.

import { useState } from 'react';
import useApi from '../hooks/useApi';
import WorkshopCard from '../components/WorkshopCard';
import SearchBar from '../components/SearchBar';
import CategorySelect from '../components/CategorySelect';
import './WorkshopsPage.css';



function WorkshopsPage() {

    let { data: workshops, loading, error } = useApi(`http://localhost:3001/ateliers`);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const filteredWorkshops = workshops?.filter(workshop =>
        workshop.titre.toLowerCase().includes(search.toLowerCase()) &&
        (category === "" || workshop.categorie === category)
    );

    return (
        <main className="workshops-container">
            <h1 className="text-center">Ateliers</h1>
            {loading && <p>Chargement...</p>}
            {error && <p>Erreur : {error.message}</p>}
            <div className="filters-container">
                <SearchBar search={search} setSearch={setSearch} />
                <CategorySelect category={category} setCategory={setCategory} categories={[...new Set(workshops?.map(w => w.categorie))]} />
            </div>

            <div className="workshops-grid">
                {filteredWorkshops && filteredWorkshops.map(workshop => (
                    <WorkshopCard workshop={workshop} key={workshop.id} />
                ))}
            </div>
            <p>Temps des ateliers : {filteredWorkshops?.reduce((total, workshop) => total + workshop.duree, 0)} minutes</p>
            <p>Nombre d’ateliers : {filteredWorkshops?.length}</p>
        </main>
    );
}

export default WorkshopsPage;