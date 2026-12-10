import useApi from '../hooks/useApi';

function ReservationNumber({ profileId }) {
    const { data: reservations, loading, error } = useApi(`http://localhost:3001/reservations?profilId=${profileId}`);

    return (
        <div>
            {loading && <p>Chargement...</p>}
            {error && <p>Erreur : {error.message}</p>}
            Nombre de réservations : {reservations ? reservations.length : 0}
        </div>
    );
}

export default ReservationNumber;