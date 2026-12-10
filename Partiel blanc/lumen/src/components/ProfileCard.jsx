import useApi from '../hooks/useApi';
import './ProfileCard.css';

function ProfileCard({ profileId }) {

    const { data: profile, loading, error } = useApi(`http://localhost:3001/profils/${profileId}`);

    if (!profileId) {
        return <p>No profile selected</p>;
    }

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }

    return (
        <div className="profile-card">
            <p>{profile.avatar}</p>
        </div>
    );
}

export default ProfileCard;