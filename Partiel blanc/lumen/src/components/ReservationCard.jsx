// À réaliser pendant l’épreuve : composant ReservationCard.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.

import './ReservationCard.css';
import useApi from '../hooks/useApi';

function ReservationCard({ reservation }) {
    const { data: atelier, loading, error } = useApi(`http://localhost:3001/ateliers/${reservation.atelierId}`);

    if (!reservation) {
        return <p>No reservation selected</p>;
    }

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error loading atelier</p>;
    }

    return (
        <article className="reservation-card">
            <h2>{atelier.titre} / {atelier.categorie}</h2>
            <img src={atelier.image} alt={atelier.titre} />
        </article>
    );
}

export default ReservationCard;