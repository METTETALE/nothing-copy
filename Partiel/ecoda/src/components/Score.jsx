import useApi from "../hooks/useApi";

function Score({ profileId }) {
    const { data: actions } = useApi(`http://localhost:3001/challengeActions?userId=${profileId}`);
    const { data: challenges } = useApi(`http://localhost:3001/challenges`);

    const score = (actions ?? []).reduce((total, action) => {
        if (action.status !== "validated") return total;

        const challenge = (challenges ?? []).find(
            item => String(item.id) === String(action.challengeId)
        );
        return total + (Number(challenge?.points) || 0);
    }, 0);

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <h3 className="mb-2 text-lg font-bold text-gray-900">Score</h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-600">Total points: {score}</p>
        </div>
    );
}

export default Score;