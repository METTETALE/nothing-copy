// À réaliser pendant l’épreuve : composant ProfileSelect.
// Conserve une seule responsabilité et définis explicitement les props nécessaires.

import useApi from '../hooks/useApi';
import ProfileCard from './ProfileCard';
import './ProfileSelect.css';

function ProfileSelect({ profileId, setProfileId }) {
    const { data: profiles, loading, error } = useApi('http://localhost:3001/profils');
    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return (
        <div>
            <ProfileCard profileId={profileId} />
            <select value={profileId} onChange={e => setProfileId(e.target.value)}>
                {profiles && profiles.map(profile => (
                    <option key={profile.id} value={profile.id}>
                        {profile.nom}
                    </option>
                ))}
            </select>
        </div>
    );
}

export default ProfileSelect;