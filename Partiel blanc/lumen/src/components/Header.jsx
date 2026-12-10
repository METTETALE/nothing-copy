// À réaliser pendant l’épreuve : composant Header.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.

import DarkBtn from './DarkBtn';
import ProfileSelector from './ProfileSelect.jsx';
import './Header.css';
import { NavLink } from 'react-router-dom';

function Header({ profileId, setProfileId }) {
    return (
        <header className="site-header">
            <NavLink to="/">
                <p className="brand">✦ LUMEN <span>ateliers & découvertes</span></p>
            </NavLink>
            <ProfileSelector profileId={profileId} setProfileId={setProfileId} />
            <DarkBtn />
        </header>
    );
}

export default Header;