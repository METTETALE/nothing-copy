// À réaliser pendant l’épreuve : composant WorkshopCard.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.

import './WorkshopCard.css';

function WorkshopCard({ workshop }) {
    if (!workshop) {
        return <p>No workshop selected</p>;
    }

    return (
        <article className="workshop-card">
            <h2>{workshop.titre} / {workshop.categorie}</h2>
            <p>{workshop.duree} Minutes</p>
            <p>{workshop.places} Personnes</p>
            <p>{workshop.description}</p>
            <img src={workshop.image} alt={workshop.titre} />
        </article>
    );
}

export default WorkshopCard;