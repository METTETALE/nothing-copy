import GoalCard from "../Cards/GoalCard";

function Goals({ goals, profileId }) {
    return (
        <section className="flex w-full flex-col items-center gap-5 pt-8">
            {goals.map((goal) => (
                <GoalCard key={goal.goalId} goal={goal} progress={goal.progressPercent} profileId={profileId} />
            ))}
        </section>
    )
}

export default Goals;