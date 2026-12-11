import useApi from "../../hooks/useApi";
import ProgressionBar from "../ProgressionBar";
import Challenges from "../Lists/Challenges";

function GoalCard({ goal, progress, profileId }) {

    const { data: ecoGoal, loading, error } = useApi(`http://localhost:3001/ecologicalGoals/${goal.goalId}`);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error loading goal</p>;

    return (
        <article className="overflow-hidden rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-900/10 transition duration-200 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-700">Objectif Ecologique</p>
                    <h2 className="text-xl font-bold text-slate-900">{ecoGoal?.label}</h2>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${goal.isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                    {goal.isActive ? "Actif" : "Inactif"}
                </span>
            </div>
            <p className="min-h-12 text-sm leading-6 text-slate-600">{ecoGoal?.description}</p>
            <ProgressionBar progress={progress} />
            <Challenges GoalId={goal.goalId} profileId={profileId} />
        </article>
    )
}

export default GoalCard;