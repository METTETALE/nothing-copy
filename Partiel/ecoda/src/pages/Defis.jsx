import { useState } from "react";

import DefisSelect from "../components/Selects/DefisSelect";
import DifficultySelect from "../components/Selects/DifficultySelect";

import useApi from "../hooks/useApi";
import ChallengesCard from "../components/Cards/ChallengesCard";
import Score from "../components/Score";

function Defis({ profileId }) {

    const [defisId, setDefisId] = useState("");

    const [difficulty, setDifficulty] = useState("");

    const { data: goals } = useApi(`http://localhost:3001/userGoals?userId=${profileId}`);

    const { data: defis } = useApi(`http://localhost:3001/challenges`);

    const selectedGoalId = Number(defisId);
    const currentDefis = defis.filter((challenge) =>
        (!defisId || challenge.goalId === selectedGoalId) &&
        (!difficulty || challenge.difficulty === difficulty) &&
        goals.some((goal) => goal.goalId === challenge.goalId && goal.isActive)
    )

    return (
        <>
            <section className="flex flex-col justify-center items-center pt-8">
                <h1 className="text-2xl font-bold mb-4">Défis</h1>
            </section>
            <section className="flex flex-col justify-center items-center pt-8">
                <div className="flex gap-4 mb-4">
                    <DefisSelect defisId={defisId} setDefisId={setDefisId} />
                    <DifficultySelect difficulty={difficulty} setDifficulty={setDifficulty} />
                </div>
                <div className="flex flex-col gap-4">
                    <ChallengesCard challenges={currentDefis} profileId={profileId} />
                    <Score profileId={profileId} />
                </div>
            </section>
        </>
    );
}

export default Defis;