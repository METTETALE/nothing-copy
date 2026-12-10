// À réaliser pendant l’épreuve : page HomePage.
// Les données et callbacks arrivent depuis le parent commun.

import LumenPresentation from '../components/LumenPresentation';
import ReservationNumber from '../components/ReservationNumber';
import ProfileSelect from '../components/ProfileSelect';
import { NavLink } from 'react-router-dom';

function HomePage({ profileId, setProfileId }) {
    return (
        <div className="app-shell">
            <main id="contenu" className="container">
                <LumenPresentation />
                <ProfileSelect profileId={profileId} setProfileId={setProfileId} />
                <ReservationNumber profileId={profileId} />
                <NavLink to="/workshops">Ateliers</NavLink>
                <NavLink to="/reservations">Profils</NavLink>
            </main>
        </div>
    );
}

export default HomePage;