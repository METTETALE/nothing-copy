// À réaliser pendant l’épreuve : page ReservationsPage.
// Les données et callbacks arrivent depuis le parent commun.

import useApi from '../hooks/useApi';
import ReservationCard from '../components/ReservationCard';
import './ReservationsPage.css';

function ReservationsPage({ profileId }) {
    const { data: reservations, loading, error } = useApi(`http://localhost:3001/reservations?profilId=${profileId}`);

    return (
        <main className="reservations-container">
            <h1 className="text-center">Réservations</h1>
            {loading && <p>Chargement...</p>}
            {error && <p>Erreur : {error.message}</p>}
            <div className="reservations-grid">
                {reservations && reservations.map(reservation => (
                    <ReservationCard reservation={reservation} key={reservation.id} />
                ))}
            </div>
        </main>
    );
}

export default ReservationsPage;