import useApi from "../../hooks/useApi";
import ChallengeTotalPoint from "../ChallengeTotalPoint";
import ChallengesCard from "../Cards/ChallengesCard";

function Challenges({ GoalId, profileId }) {
    const { data: challenges, loading, error } = useApi(`http://localhost:3001/challenges?goalId=${GoalId}`);


    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading challenges</p>;

    return (
        <section className="grid grid-cols-1 gap-5 pt-8">
            <ChallengesCard challenges={challenges} profileId={profileId} />
            <ChallengeTotalPoint ChallengeId={GoalId} UserId={profileId} TotalPoints={challenges.reduce((total, challenge) => total + challenge.points, 0)} />
        </section>
    )
}

export default Challenges;