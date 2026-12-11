import useApi from "../hooks/useApi";

function ChallengeTotalPoint({ ChallengeId, UserId, TotalPoints }) {
    const { data: userActions, loading, error } = useApi(`http://localhost:3001/challengeActions?goalId=${ChallengeId}&userId=${UserId}`);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading user actions</p>;

    return (
        <p>Total : {userActions?.reduce((total, action) => total + action.points, 0)} / {TotalPoints} points</p>
    )
}

export default ChallengeTotalPoint;