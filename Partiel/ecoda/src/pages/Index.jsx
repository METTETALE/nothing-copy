import useApi from "../hooks/useApi";
import Welcome from "../components/Welcome";
import Goals from "../components/Lists/Goals";


function Index({ profileId }) {

    const { data: user, loading, error } = useApi(`http://localhost:3001/users/${profileId}`);
    const { data: goals } = useApi(`http://localhost:3001/userGoals?userId=${profileId}`);

    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {user && <Welcome user={user} />}
            {goals && <Goals goals={goals} profileId={profileId} />}
        </>
    )
}
export default Index;