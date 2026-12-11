import useApi from "../../hooks/useApi";
import Status from "../Status";

function ChallengesCard({ challenges, profileId }) {

    let { data: actions } = useApi(`http://localhost:3001/challengeActions?userId=${profileId}`);

    console.log(actions, challenges)

    challenges = challenges.map(challenge => {
        const action = actions?.find(a => a.challengeId === Number(challenge.id));
        return {
            ...challenge,
            status: action?.status
        };
    });

    return (
        challenges.map((challenge) => (
            <div key={challenge.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <h3 className="mb-2 text-lg font-bold text-gray-900">{challenge.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">{challenge.description}</p>
                <div className="flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
                        Difficulté : {challenge.difficulty}
                    </span>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
                        Points : {challenge.points}
                    </span>
                    <Status status={challenge.status} />
                </div>
            </div>
        ))
    );
}

export default ChallengesCard;