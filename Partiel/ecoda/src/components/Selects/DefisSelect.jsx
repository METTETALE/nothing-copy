import useApi from "../../hooks/useApi";

function DefisSelect({ defisId, setDefisId }) {

    const { data: defis } = useApi(`http://localhost:3001/ecologicalGoals`);

    return (
        <select
            value={defisId}
            onChange={e => setDefisId(e.target.value)}
            className="w-full max-w-[360px] cursor-pointer rounded-[10px] border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-800 shadow-[0_2px_6px_rgba(15,23,42,0.08)] outline-none"
        >
            <option value="">Sélectionnez un objectif</option>
            {defis?.map(d => (
                <option key={d.id} value={d.id}>
                    {d.label}
                </option>
            ))}
        </select>
    );
}

export default DefisSelect;